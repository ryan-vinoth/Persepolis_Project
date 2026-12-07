(function () {
  "use strict";

  const gameFrame = document.getElementById("persepolis-game-frame");
  const scriptUrl = document.currentScript && document.currentScript.src
    ? document.currentScript.src
    : window.location.href;
  const musicSettingKey = "persepolis-game-music-enabled";
  const soundSettingKey = "persepolis-game-sound-enabled";
  const audioStartedKey = "persepolis-game-sound-started";
  const activeMusicTrackKey = "persepolis-game-active-music-track";
  const musicPositionKeyPrefix = "persepolis-game-music-position-";
  const musicVolume = 0.55;
  const crossfadeDuration = 350;
  const audioContextConstructor = window.AudioContext || window.webkitAudioContext;
  const tracks = {
    nature: {
      name: "Leberch Nature",
      src: new URL("Multimedia/leberch-nature-625666.mp3", scriptUrl).href
    },
    quiz: {
      name: "The Mountain Tech Corporate",
      src: new URL("Multimedia/the_mountain-tech-corporate-593075.mp3", scriptUrl).href
    },
    epic: {
      name: "Inspirational Epic",
      src: new URL("Multimedia/atlasaudio-inspirational-epic-636099.mp3", scriptUrl).href
    }
  };
  const decks = [new Audio(), new Audio()];
  let musicEnabled = window.sessionStorage.getItem(musicSettingKey) !== "false";
  let soundEnabled = window.sessionStorage.getItem(soundSettingKey) !== "false";
  let audioStarted = window.sessionStorage.getItem(audioStartedKey) === "true";
  let audioContext = null;
  let audioMaster = null;
  let selectedTrackId = null;
  let activeDeckIndex = null;
  let fadeFrame = null;
  let transitionId = 0;
  let pendingTrackId = null;
  let audioError = null;
  let lastPageHref = null;
  let lastTrackId = null;

  decks.forEach(function (audio) {
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
  });

  function getPositionKey(trackId, field) {
    return musicPositionKeyPrefix + trackId + "-" + field;
  }

  function reportError(error) {
    audioError = error instanceof Error ? error : new Error(String(error));
    window.console.error("Game audio could not be played.", audioError);
    publishAudioState();
  }

  function publishAudioState() {
    if (!gameFrame.contentWindow) {
      return;
    }
    gameFrame.contentWindow.postMessage({
      type: "persepolis-audio-state",
      musicEnabled: musicEnabled,
      soundEnabled: soundEnabled,
      errorMessage: audioError ? audioError.message : ""
    }, "*");
  }

  function savePosition(trackId, audio, wasPlaying) {
    if (!trackId || !audio || !Number.isFinite(audio.currentTime)) {
      return;
    }

    window.sessionStorage.setItem(getPositionKey(trackId, "time"), String(audio.currentTime));
    window.sessionStorage.setItem(getPositionKey(trackId, "saved-at"), String(Date.now()));
    window.sessionStorage.setItem(
      getPositionKey(trackId, "playing"),
      String(wasPlaying && !audio.paused)
    );
    window.sessionStorage.setItem(activeMusicTrackKey, trackId);
  }

  function getSavedPosition(trackId, duration) {
    if (trackId !== "nature") {
      const previousTrackId = window.sessionStorage.getItem(activeMusicTrackKey);
      if (trackId !== "epic" || previousTrackId !== "epic") {
        return 0;
      }
    }

    const storedPosition = Number(
      window.sessionStorage.getItem(getPositionKey(trackId, "time"))
    );
    let position = Number.isFinite(storedPosition) && storedPosition >= 0
      ? storedPosition
      : 0;
    const previousTrackId = window.sessionStorage.getItem(activeMusicTrackKey);
    const wasPlaying = window.sessionStorage.getItem(
      getPositionKey(trackId, "playing")
    ) === "true";
    const savedAt = Number(
      window.sessionStorage.getItem(getPositionKey(trackId, "saved-at"))
    );

    if (
      previousTrackId === trackId &&
      wasPlaying &&
      Number.isFinite(savedAt) &&
      savedAt > 0
    ) {
      position += Math.max(0, (Date.now() - savedAt) / 1000);
    }
    return position % duration;
  }

  function setDeckTrack(audio, trackId) {
    if (audio.dataset.trackId === trackId) {
      return;
    }
    audio.pause();
    audio.volume = 0;
    audio.src = tracks[trackId].src;
    audio.dataset.trackId = trackId;
    audio.load();
  }

  function waitForMetadata(audio, trackId) {
    if (
      audio.readyState >= 1 &&
      Number.isFinite(audio.duration) &&
      audio.duration > 0
    ) {
      return Promise.resolve();
    }

    return new Promise(function (resolve, reject) {
      audio.addEventListener("loadedmetadata", resolve, { once: true });
      audio.addEventListener("error", function () {
        reject(new Error("The " + tracks[trackId].name + " music file could not be loaded."));
      }, { once: true });
    });
  }

  function cancelFade() {
    if (fadeFrame !== null) {
      window.cancelAnimationFrame(fadeFrame);
      fadeFrame = null;
    }
  }

  function fadeBetween(oldAudio, newAudio, duration, id) {
    cancelFade();
    const oldVolume = oldAudio && !oldAudio.paused ? oldAudio.volume : 0;
    const newVolume = newAudio.volume;
    const fadeStartedAt = window.performance.now();

    function updateVolume(now) {
      if (id !== transitionId || !musicEnabled) {
        fadeFrame = null;
        return;
      }

      const progress = Math.max(0, Math.min(1, (now - fadeStartedAt) / duration));
      if (oldAudio && oldAudio !== newAudio) {
        oldAudio.volume = oldVolume * (1 - progress);
      }
      newAudio.volume = newVolume + (musicVolume - newVolume) * progress;

      if (progress < 1) {
        fadeFrame = window.requestAnimationFrame(updateVolume);
      } else {
        if (oldAudio && oldAudio !== newAudio) {
          oldAudio.pause();
          oldAudio.volume = 0;
          savePosition(oldAudio.dataset.trackId, oldAudio, false);
        }
        newAudio.volume = musicVolume;
        fadeFrame = null;
      }
    }

    fadeFrame = window.requestAnimationFrame(updateVolume);
  }

  function startDeck(trackId, deckIndex, oldAudio, restartTrack) {
    const audio = decks[deckIndex];
    setDeckTrack(audio, trackId);
    audio.volume = 0;
    const id = ++transitionId;
    pendingTrackId = trackId;
    let playback;

    try {
      playback = audio.play();
    } catch (error) {
      pendingTrackId = null;
      reportError(error);
      return Promise.resolve(false);
    }

    return Promise.all([
      Promise.resolve(playback),
      waitForMetadata(audio, trackId)
    ]).then(function () {
      if (!musicEnabled || id !== transitionId) {
        audio.pause();
        return false;
      }

      audio.currentTime = restartTrack ? 0 : getSavedPosition(trackId, audio.duration);
      pendingTrackId = null;
      activeDeckIndex = deckIndex;
      selectedTrackId = trackId;
      audioStarted = true;
      audioError = null;
      window.sessionStorage.setItem(audioStartedKey, "true");
      window.sessionStorage.setItem(activeMusicTrackKey, trackId);
      window.sessionStorage.setItem(getPositionKey(trackId, "playing"), "true");
      fadeBetween(oldAudio, audio, oldAudio ? crossfadeDuration : 400, id);
      publishAudioState();
      return true;
    }).catch(function (error) {
      if (id === transitionId) {
        pendingTrackId = null;
        reportError(error);
      }
      return false;
    });
  }

  function selectTrack(trackId, shouldPlay, restartTrack) {
    if (!tracks[trackId]) {
      return;
    }
    if (trackId === selectedTrackId) {
      if (pendingTrackId === trackId || !shouldPlay || !musicEnabled) {
        return;
      }
      const activeAudio = activeDeckIndex === null ? null : decks[activeDeckIndex];
      if (restartTrack) {
        const nextDeckIndex = activeDeckIndex === null ? 0 : 1 - activeDeckIndex;
        startDeck(trackId, nextDeckIndex, activeAudio && !activeAudio.paused
          ? activeAudio
          : null, true);
        return;
      }
      if (
        !activeAudio ||
        activeAudio.dataset.trackId !== trackId ||
        activeAudio.paused
      ) {
        const nextDeckIndex = activeAudio && activeAudio.dataset.trackId !== trackId
          ? 1 - activeDeckIndex
          : (activeDeckIndex === null ? 0 : activeDeckIndex);
        startDeck(trackId, nextDeckIndex, activeAudio && !activeAudio.paused
          ? activeAudio
          : null);
      }
      return;
    }

    const oldDeck = activeDeckIndex === null ? null : decks[activeDeckIndex];
    if (oldDeck) {
      savePosition(oldDeck.dataset.trackId, oldDeck, false);
    }

    selectedTrackId = trackId;
    if (!shouldPlay || !musicEnabled) {
      transitionId += 1;
      pendingTrackId = null;
      cancelFade();
      if (oldDeck) {
        oldDeck.pause();
        oldDeck.volume = 0;
      }
      publishAudioState();
      return;
    }

    const nextDeckIndex = activeDeckIndex === null ? 0 : 1 - activeDeckIndex;
    startDeck(trackId, nextDeckIndex, oldDeck);
  }

  function ensureAudioContext() {
    if (!audioContextConstructor) {
      return Promise.resolve(false);
    }

    try {
      if (!audioContext) {
        audioContext = new audioContextConstructor();
        audioMaster = audioContext.createGain();
        audioMaster.gain.value = 0.24;
        audioMaster.connect(audioContext.destination);
      }
    } catch (error) {
      reportError(error);
      return Promise.resolve(false);
    }

    if (audioContext.state === "running") {
      return Promise.resolve(true);
    }
    return audioContext.resume().then(function () {
      return true;
    }).catch(function (error) {
      if (error.name !== "NotAllowedError") {
        reportError(error);
      }
      return false;
    });
  }

  function playButtonSound() {
    if (!audioContext || !audioMaster || audioContext.state !== "running") {
      return;
    }

    function playTone(frequency, duration, volume, delay) {
      const startTime = audioContext.currentTime + delay;
      const endTime = startTime + duration;
      const oscillator = audioContext.createOscillator();
      const envelope = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, startTime);
      envelope.gain.setValueAtTime(0.0001, startTime);
      envelope.gain.exponentialRampToValueAtTime(
        volume,
        startTime + Math.min(0.04, duration / 3)
      );
      envelope.gain.exponentialRampToValueAtTime(0.0001, endTime);
      oscillator.connect(envelope);
      envelope.connect(audioMaster);
      oscillator.start(startTime);
      oscillator.stop(endTime + 0.02);
    }

    playTone(880, 0.075, 0.075, 0);
    playTone(1318.51, 0.095, 0.045, 0.045);
  }

  function activateAudio(includeButtonSound) {
    if (selectedTrackId && musicEnabled) {
      selectTrack(selectedTrackId, true);
    }
    if (!soundEnabled && !includeButtonSound) {
      return;
    }
    ensureAudioContext().then(function (ready) {
      if (ready && soundEnabled && includeButtonSound) {
        playButtonSound();
      }
    });
  }

  function setMusicEnabled(enabled) {
    musicEnabled = enabled;
    window.sessionStorage.setItem(musicSettingKey, String(musicEnabled));
    audioError = null;

    if (!musicEnabled) {
      transitionId += 1;
      pendingTrackId = null;
      cancelFade();
      decks.forEach(function (audio) {
        savePosition(audio.dataset.trackId, audio, false);
        audio.pause();
        audio.volume = 0;
      });
    } else if (selectedTrackId) {
      selectTrack(selectedTrackId, audioStarted);
    }
    publishAudioState();
  }

  function setSoundEnabled(enabled) {
    soundEnabled = enabled;
    window.sessionStorage.setItem(soundSettingKey, String(soundEnabled));
    publishAudioState();
  }

  function resolveGamePage(pageUrl) {
    const destination = new URL(pageUrl, window.location.href);
    if (destination.protocol !== window.location.protocol) {
      throw new Error("The game shell can only open pages from the same site.");
    }
    const projectRoot = new URL("../", window.location.href).pathname;
    if (
      destination.protocol === "http:" ||
      destination.protocol === "https:"
    ) {
      if (destination.origin !== window.location.origin) {
        throw new Error("The game shell can only open pages from the same site.");
      }
    } else if (destination.protocol !== "file:") {
      throw new Error("The selected game page uses an unsupported address.");
    }
    if (!destination.pathname.startsWith(projectRoot)) {
      throw new Error("The selected game page is outside this game folder.");
    }
    if (destination.pathname.toLowerCase().endsWith("/game_shell.html")) {
      throw new Error("The game shell cannot load itself as a game page.");
    }
    return destination;
  }

  function showShellError(message) {
    document.body.textContent = "";
    const error = document.createElement("p");
    error.setAttribute("role", "alert");
    error.textContent = message;
    error.style.cssText = "margin:2rem;font:16px sans-serif;color:#7f1d1d";
    document.body.appendChild(error);
  }

  function updateShellPage(destination, title) {
    document.title = title || "Persepolis Game";
    const shellUrl = new URL(window.location.href);
    shellUrl.searchParams.set("page", destination.href);
    window.history.replaceState(window.history.state, "", shellUrl.href);
    if (gameFrame.contentWindow) {
      gameFrame.contentWindow.postMessage({
        type: "persepolis-audio-state",
        musicEnabled: musicEnabled,
        soundEnabled: soundEnabled,
        errorMessage: audioError ? audioError.message : ""
      }, "*");
    }
  }

  window.addEventListener("message", function (event) {
    if (event.source !== gameFrame.contentWindow || !event.data) {
      return;
    }

    const message = event.data;
    if (message.type === "persepolis-game-page") {
      let destination;
      try {
        destination = resolveGamePage(message.href);
      } catch (error) {
        showShellError(error.message);
        return;
      }

      updateShellPage(destination, message.title);
      const restartQuiz =
        message.trackId === "quiz" &&
        (lastTrackId !== "quiz" || lastPageHref !== message.href);
      selectTrack(
        message.trackId,
        audioStarted && musicEnabled,
        restartQuiz
      );
      lastTrackId = message.trackId;
      lastPageHref = message.href;
      publishAudioState();
    } else if (message.type === "persepolis-music-toggle") {
      if (audioError && musicEnabled) {
        audioError = null;
      }
      setMusicEnabled(!musicEnabled);
    } else if (message.type === "persepolis-sound-toggle") {
      setSoundEnabled(!soundEnabled);
      if (soundEnabled) {
        activateAudio(true);
      }
    } else if (message.type === "persepolis-audio-toggle") {
      if (audioError && musicEnabled) {
        audioError = null;
        activateAudio(true);
      } else {
        setMusicEnabled(!musicEnabled);
      }
    } else if (message.type === "persepolis-audio-interaction") {
      if (soundEnabled) {
        audioStarted = true;
        window.sessionStorage.setItem(audioStartedKey, "true");
        activateAudio(true);
      }
    }
  });

  window.addEventListener("pagehide", function () {
    decks.forEach(function (audio) {
      savePosition(audio.dataset.trackId, audio, !audio.paused);
    });
    if (selectedTrackId) {
      window.sessionStorage.setItem(activeMusicTrackKey, selectedTrackId);
    }
  });

  try {
    const requestedPage = new URLSearchParams(window.location.search).get("page");
    const initialPage = resolveGamePage(
      requestedPage || new URL("../Persepolis_Homepage.html", scriptUrl).href
    );
    gameFrame.src = initialPage.href;
  } catch (error) {
    showShellError(error.message);
  }
}());
