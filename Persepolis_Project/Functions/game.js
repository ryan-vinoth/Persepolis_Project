(function () {
  "use strict";

  const isEmbeddedGamePage = window.self !== window.top;
  if (
    !isEmbeddedGamePage &&
    !window.location.pathname.toLowerCase().endsWith("/game_shell.html")
  ) {
    const scriptUrl = document.currentScript && document.currentScript.src
      ? document.currentScript.src
      : window.location.href;
    const shellUrl = new URL("Game_Shell.html", scriptUrl);
    shellUrl.searchParams.set("page", window.location.href);
    window.location.replace(shellUrl.href);
    return;
  }

  const scoreKey = "persepolis-game-score";
  const correctAnswersKey = "persepolis-game-correct";
  const incorrectAnswersKey = "persepolis-game-incorrect";
  const sceneProgressKey = "persepolis-game-scene-progress";
  const finalizedStatsKey = "persepolis-game-final-stats";
  const playableScenes = {
    community: ["1", "2", "3", "4"],
    war: ["1", "2", "3", "4"],
    law: ["1", "2", "3", "4"],
    class: ["1", "2", "3", "4"]
  };
  const scoreDisplays = [];
  const progressDisplays = [];
  const minorTitleCaseWords = new Set([
    "a", "an", "and", "as", "at", "but", "by", "for", "from",
    "in", "into", "nor", "of", "on", "or", "over", "per", "the",
    "to", "via", "with"
  ]);

  function formatButtonLabel(label) {
    return label.split(" ").map(function (word, wordIndex) {
      return word.split("-").map(function (part) {
        if (/\d/.test(part)) {
          return part;
        }

        const prefix = part.match(/^[^A-Za-z]*/)[0];
        const suffix = part.match(/[^A-Za-z]*$/)[0];
        const core = part.slice(prefix.length, part.length - suffix.length);
        if (!core) {
          return part;
        }

        const lowercase = core.toLowerCase();
        if (wordIndex > 0 && minorTitleCaseWords.has(lowercase)) {
          return prefix + lowercase + suffix;
        }
        return prefix + lowercase.charAt(0).toUpperCase() + lowercase.slice(1) + suffix;
      }).join("-");
    }).join(" ");
  }

  function formatAnswerChoice(choice) {
    const answer = choice.trim().replace(/\.+$/, "");
    return answer.replace(/^([a-z])/, function (firstLetter) {
      return firstLetter.toUpperCase();
    });
  }

  function enablePageTransitions() {
    window.addEventListener("pageshow", function () {
      document.body.classList.remove("page-leaving");
    });

    document.addEventListener("click", function (event) {
      const target = event.target;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest("a[href]");
      const linkTarget = link ? link.target.toLowerCase() : "";
      if (
        !link ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        link.hasAttribute("download") ||
        (linkTarget && linkTarget !== "_self") ||
        document.body.classList.contains("page-leaving")
      ) {
        return;
      }

      const destination = new URL(link.href, window.location.href);
      if (
        destination.protocol !== window.location.protocol ||
        (destination.protocol !== "file:" && destination.origin !== window.location.origin) ||
        (destination.pathname === window.location.pathname &&
          destination.search === window.location.search)
      ) {
        return;
      }

      event.preventDefault();
      fadeOutMusicForNavigation();
      document.body.classList.add("page-leaving");
      window.setTimeout(function () {
        window.location.assign(destination.href);
      }, 180);
    });
  }

  function readScore() {
    const savedScore = window.sessionStorage.getItem(scoreKey);
    if (savedScore === null) {
      return 0;
    }

    const score = Number(savedScore);
    if (!Number.isSafeInteger(score)) {
      throw new Error("The saved score is invalid.");
    }
    return score;
  }

  function readAnswerCount(key, label) {
    const savedCount = window.sessionStorage.getItem(key);
    if (savedCount === null) {
      return 0;
    }

    const count = Number(savedCount);
    if (!Number.isSafeInteger(count) || count < 0) {
      throw new Error("The saved " + label + " count is invalid.");
    }
    return count;
  }

  function getStats() {
    return {
      score: readScore(),
      correct: readAnswerCount(correctAnswersKey, "correct answer"),
      incorrect: readAnswerCount(incorrectAnswersKey, "incorrect answer")
    };
  }

  function getGameProgress() {
    const savedProgress = readSceneProgress();
    let scenesCompleted = 0;
    let quizzesCompleted = 0;
    let scenesTotal = 0;
    let quizzesTotal = 0;

    Object.keys(playableScenes).forEach(function (themeId) {
      const sceneIds = playableScenes[themeId];
      const themeProgress = savedProgress[themeId] || { visited: [], explored: [], completed: [] };
      scenesTotal += sceneIds.length;
      quizzesTotal += sceneIds.length;
      scenesCompleted += sceneIds.filter(function (sceneId) {
        return (themeProgress.explored || []).includes(sceneId);
      }).length;
      quizzesCompleted += sceneIds.filter(function (sceneId) {
        return themeProgress.completed.includes(sceneId);
      }).length;
    });

    const totalItems = scenesTotal + quizzesTotal;
    const completedItems = scenesCompleted + quizzesCompleted;
    return {
      scenesCompleted: scenesCompleted,
      quizzesCompleted: quizzesCompleted,
      scenesTotal: scenesTotal,
      quizzesTotal: quizzesTotal,
      completedItems: completedItems,
      totalItems: totalItems,
      percentage: Math.round(completedItems / totalItems * 100),
      isComplete: completedItems === totalItems
    };
  }

  function readFinalStats() {
    const savedStats = window.sessionStorage.getItem(finalizedStatsKey);
    if (savedStats === null) {
      return null;
    }

    let stats;
    try {
      stats = JSON.parse(savedStats);
    } catch (error) {
      throw new Error("The finalized results are invalid: " + error.message);
    }
    if (
      !stats ||
      typeof stats !== "object" ||
      !Number.isSafeInteger(stats.score) ||
      !Number.isSafeInteger(stats.correct) ||
      !Number.isSafeInteger(stats.incorrect) ||
      !Number.isSafeInteger(stats.questionsAnswered) ||
      typeof stats.gameComplete !== "boolean"
    ) {
      throw new Error("The finalized results are invalid.");
    }
    return stats;
  }

  function finalizeGame() {
    const existingStats = readFinalStats();
    if (existingStats) {
      return existingStats;
    }

    const stats = getStats();
    const progress = getGameProgress();
    const questionsAnswered = stats.correct + stats.incorrect;
    if (!Number.isSafeInteger(questionsAnswered)) {
      throw new Error("The total number of answered questions is too large to save.");
    }

    const finalStats = {
      score: stats.score,
      correct: stats.correct,
      incorrect: stats.incorrect,
      questionsAnswered: questionsAnswered,
      accuracy: questionsAnswered === 0
        ? 0
        : Math.round(stats.correct / questionsAnswered * 100),
      scenesCompleted: progress.scenesCompleted,
      scenesTotal: progress.scenesTotal,
      quizzesCompleted: progress.quizzesCompleted,
      quizzesTotal: progress.quizzesTotal,
      gameComplete: progress.isComplete
    };
    window.sessionStorage.setItem(finalizedStatsKey, JSON.stringify(finalStats));
    return finalStats;
  }

  function ensureGameActive() {
    if (window.sessionStorage.getItem(finalizedStatsKey) !== null) {
      throw new Error("This game session has been finalized. Start a new game to continue.");
    }
  }

  function readSceneProgress() {
    const savedProgress = window.sessionStorage.getItem(sceneProgressKey);
    if (savedProgress === null) {
      return {};
    }

    let progress;
    try {
      progress = JSON.parse(savedProgress);
    } catch (error) {
      throw new Error("The saved scene progress is invalid: " + error.message);
    }
    if (!progress || typeof progress !== "object" || Array.isArray(progress)) {
      throw new Error("The saved scene progress is invalid.");
    }

    Object.keys(progress).forEach(function (themeId) {
      const themeProgress = progress[themeId];
      if (
        !themeProgress ||
        !Array.isArray(themeProgress.visited) ||
        !Array.isArray(themeProgress.completed) ||
        !themeProgress.visited.every(function (sceneId) { return typeof sceneId === "string"; }) ||
        !themeProgress.completed.every(function (sceneId) { return typeof sceneId === "string"; }) ||
        (themeProgress.explored !== undefined &&
          (!Array.isArray(themeProgress.explored) ||
            !themeProgress.explored.every(function (sceneId) { return typeof sceneId === "string"; })))
      ) {
        throw new Error("The saved scene progress is invalid.");
      }
    });
    return progress;
  }

  function getThemeProgress(themeId) {
    if (typeof themeId !== "string" || themeId.length === 0) {
      throw new Error("A theme ID is required to read scene progress.");
    }

    const progress = readSceneProgress();
    const themeProgress = progress[themeId] || { visited: [], explored: [], completed: [] };
    return {
      visited: themeProgress.visited.slice(),
      explored: (themeProgress.explored || []).slice(),
      completed: themeProgress.completed.slice()
    };
  }

  function updateThemeProgress(themeId, sceneId, property) {
    if (
      typeof themeId !== "string" ||
      themeId.length === 0 ||
      typeof sceneId !== "string" ||
      sceneId.length === 0
    ) {
      throw new Error("Theme and scene IDs are required to save scene progress.");
    }
    ensureGameActive();

    const progress = readSceneProgress();
    if (!progress[themeId]) {
      progress[themeId] = { visited: [], explored: [], completed: [] };
    } else if (!Array.isArray(progress[themeId].explored)) {
      progress[themeId].explored = [];
    }
    if (!progress[themeId][property].includes(sceneId)) {
      progress[themeId][property].push(sceneId);
    }
    window.sessionStorage.setItem(sceneProgressKey, JSON.stringify(progress));
    refreshGameProgress();
    return getThemeProgress(themeId);
  }

  function resetGame() {
    window.sessionStorage.setItem(scoreKey, "0");
    window.sessionStorage.setItem(correctAnswersKey, "0");
    window.sessionStorage.setItem(incorrectAnswersKey, "0");
    window.sessionStorage.removeItem(sceneProgressKey);
    window.sessionStorage.removeItem(finalizedStatsKey);
    refreshScore();
    refreshGameProgress();
  }

  function refreshScore() {
    let score;
    try {
      score = readScore();
    } catch (error) {
      scoreDisplays.forEach(function (display) {
        display.textContent = "Score unavailable";
        display.title = error.message;
      });
      return;
    }

    scoreDisplays.forEach(function (display) {
      display.textContent = "Score: " + score;
      display.removeAttribute("title");
    });
  }

  function addScore(points) {
    if (!Number.isSafeInteger(points)) {
      throw new Error("Score points must be a whole number.");
    }

    const total = readScore() + points;
    if (!Number.isSafeInteger(total)) {
      throw new Error("The score is too large to save.");
    }
    window.sessionStorage.setItem(scoreKey, String(total));
    refreshScore();
    if (points !== 0) {
      scoreDisplays.forEach(function (display) {
        display.classList.remove("game-score-pulse");
        void display.offsetWidth;
        display.classList.add("game-score-pulse");
      });
    }
    return total;
  }

  function recordAnswer(isCorrect) {
    if (typeof isCorrect !== "boolean") {
      throw new Error("An answer result must be correct or incorrect.");
    }
    ensureGameActive();

    const key = isCorrect ? correctAnswersKey : incorrectAnswersKey;
    const label = isCorrect ? "correct answer" : "incorrect answer";
    const count = readAnswerCount(key, label);
    if (!Number.isSafeInteger(count + 1)) {
      throw new Error("The " + label + " count is too large to save.");
    }

    addScore(isCorrect ? 10 : -5);
    window.sessionStorage.setItem(key, String(count + 1));
    return getStats();
  }

  function refreshGameProgress() {
    progressDisplays.forEach(function (display) {
      const progressBar = display.querySelector(".game-progress-track");
      const fill = display.querySelector(".game-progress-fill");
      const percentage = display.querySelector(".game-progress-percentage");
      const detail = display.querySelector(".game-progress-detail");
      try {
        const progress = getGameProgress();
        progressBar.setAttribute("aria-valuenow", String(progress.percentage));
        progressBar.setAttribute(
          "aria-valuetext",
          progress.percentage + "% complete; " + progress.completedItems +
            " of " + progress.totalItems + " total activities complete. " +
            progress.scenesCompleted + " scenes explored and " +
            progress.quizzesCompleted + " quizzes completed."
        );
        fill.style.setProperty("--game-progress", progress.percentage + "%");
        percentage.textContent = progress.percentage + "%";
        detail.textContent = progress.completedItems + " / " + progress.totalItems;
        display.removeAttribute("title");
      } catch (error) {
        percentage.textContent = "Unavailable";
        detail.textContent = "Progress could not be loaded.";
        display.title = error.message;
      }
    });
  }

  function enableGameProgressMeter() {
    if (
      document.body.classList.contains("home-page") ||
      document.body.classList.contains("game-info-page") ||
      document.body.classList.contains("game-complete-page")
    ) {
      return;
    }

    document.body.classList.add("has-game-progress-meter");
    const meter = document.createElement("aside");
    meter.className = "game-progress-meter";
    meter.setAttribute("aria-label", "Overall game progress");

    const label = document.createElement("span");
    label.className = "game-progress-label";
    label.textContent = "Game progress";
    meter.appendChild(label);

    const percentage = document.createElement("strong");
    percentage.className = "game-progress-percentage";
    meter.appendChild(percentage);

    const track = document.createElement("div");
    track.className = "game-progress-track";
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-label", "Game completion");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");
    const fill = document.createElement("span");
    fill.className = "game-progress-fill";
    track.appendChild(fill);
    meter.appendChild(track);

    const detail = document.createElement("span");
    detail.className = "game-progress-detail";
    meter.appendChild(detail);

    document.body.appendChild(meter);
    progressDisplays.push(meter);
    refreshGameProgress();
  }

  function showConfirmationDialog(titleText, messageText, confirmText, onConfirm) {
    const dialog = document.createElement("dialog");
    dialog.className = "home-confirmation";
    dialog.setAttribute("aria-labelledby", "confirmation-title");
    dialog.setAttribute("aria-describedby", "confirmation-message");

    const heading = document.createElement("h2");
    heading.id = "confirmation-title";
    heading.textContent = titleText;
    dialog.appendChild(heading);

    const message = document.createElement("p");
    message.id = "confirmation-message";
    message.textContent = messageText;
    dialog.appendChild(message);

    const actions = document.createElement("div");
    actions.className = "home-confirmation-actions";

    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.textContent = "Cancel";
    cancel.autofocus = true;
    cancel.addEventListener("click", function () {
      dialog.close();
      dialog.remove();
    });
    actions.appendChild(cancel);

    const confirm = document.createElement("button");
    confirm.type = "button";
    confirm.textContent = confirmText;
    confirm.addEventListener("click", function () {
      dialog.close();
      dialog.remove();
      onConfirm();
    });
    actions.appendChild(confirm);

    dialog.appendChild(actions);
    dialog.addEventListener("cancel", function () {
      dialog.remove();
    });
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  function enableHomeNotice() {
    document.addEventListener("click", function (event) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest("a[href]");
      if (!link || event.defaultPrevented || link.hasAttribute("data-start-game")) {
        return;
      }

      const destination = new URL(link.href, window.location.href);
      if (
        destination.protocol === window.location.protocol &&
        destination.pathname.toLowerCase().endsWith("/persepolis_homepage.html") &&
        destination.pathname !== window.location.pathname
      ) {
        event.preventDefault();
        showConfirmationDialog(
          "Go to Home?",
          "Returning home resets the score, answer counts, and scene progress for this game session.",
          "Go to Home",
          function () {
            try {
              resetGame();
            } catch (error) {
              window.alert("The results could not be reset: " + error.message);
              return;
            }
            window.location.assign(destination.href);
          }
        );
      }
    });
  }

  function enableFinalResultsNotice() {
    document.addEventListener("click", function (event) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest("a[data-finalize-game]");
      if (!link || event.defaultPrevented) {
        return;
      }

      const destination = new URL(link.href, window.location.href);
      event.preventDefault();
      showConfirmationDialog(
        "End This Game?",
        "The game can be ended here, and the score will be finalized.",
        "End Game",
        function () {
          try {
            finalizeGame();
          } catch (error) {
            window.alert("The results could not be finalized: " + error.message);
            return;
          }
          window.location.assign(destination.href);
        }
      );
    });
  }

  function enableStartGame() {
    const startLink = document.querySelector("[data-start-game]");
    if (!startLink) {
      return;
    }

    startLink.addEventListener("click", function (event) {
      event.preventDefault();
      try {
        resetGame();
      } catch (error) {
        window.alert("The game could not be reset: " + error.message);
        return;
      }
      window.location.assign(startLink.href);
    });
  }

  const musicSettingKey = "persepolis-game-music-enabled";
  const soundSettingKey = "persepolis-game-sound-enabled";
  const audioStartedKey = "persepolis-game-sound-started";
  const activeMusicTrackKey = "persepolis-game-active-music-track";
  const musicPositionKeyPrefix = "persepolis-game-music-position-";
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  const gameScriptUrl = document.currentScript && document.currentScript.src
    ? document.currentScript.src
    : window.location.href;
  const musicTracks = {
    nature: {
      id: "nature",
      name: "Leberch Nature",
      src: new URL("Multimedia/leberch-nature-625666.mp3", gameScriptUrl).href
    },
    quiz: {
      id: "quiz",
      name: "The Mountain Tech Corporate",
      src: new URL("Multimedia/the_mountain-tech-corporate-593075.mp3", gameScriptUrl).href
    },
    epic: {
      id: "epic",
      name: "Inspirational Epic",
      src: new URL("Multimedia/atlasaudio-inspirational-epic-636099.mp3", gameScriptUrl).href
    }
  };
  const musicVolume = 0.55;
  let gameMusicEnabled = window.sessionStorage.getItem(musicSettingKey) !== "false";
  let gameSoundEnabled = window.sessionStorage.getItem(soundSettingKey) !== "false";
  let gameAudioError = null;
  let gameAudioContext = null;
  let gameAudioMaster = null;
  let gameMusicButton = null;
  let gameSoundButton = null;
  let gameMusic = null;
  let gameMusicTrack = null;
  let gameMusicFadeFrame = null;
  let gameMusicStartPromise = null;
  let musicPositionRestored = false;

  function getMusicTrackId() {
    if (document.body.classList.contains("community-quiz")) {
      return "quiz";
    }
    if (
      document.body.classList.contains("game-complete-page") ||
      document.body.classList.contains("game-conclusion") ||
      document.body.classList.contains("learned-theme-page") ||
      document.body.classList.contains("game-ending")
    ) {
      return "epic";
    }
    return "nature";
  }

  function getMusicPositionKey(trackId, field) {
    return musicPositionKeyPrefix + trackId + "-" + field;
  }

  function updateAudioButton() {
    if (gameMusicButton) {
      gameMusicButton.textContent = gameMusicEnabled ? "Music: On" : "Music: Off";
      gameMusicButton.title = gameMusicEnabled
        ? "Music is on. Click to turn music off."
        : "Music is off. Click to turn music on.";
      gameMusicButton.setAttribute(
        "aria-label",
        gameMusicEnabled ? "Music On; Click to Turn Off" : "Music Off; Click to Turn On"
      );
      gameMusicButton.setAttribute("aria-pressed", String(gameMusicEnabled));
    }

    if (gameSoundButton) {
      gameSoundButton.textContent = gameSoundEnabled ? "Sound: On" : "Sound: Off";
      gameSoundButton.title = gameSoundEnabled
        ? "Button sounds are on. Click to turn sound off."
        : "Button sounds are off. Click to turn sound on.";
      gameSoundButton.setAttribute(
        "aria-label",
        gameSoundEnabled ? "Sound On; Click to Turn Off" : "Sound Off; Click to Turn On"
      );
      gameSoundButton.setAttribute("aria-pressed", String(gameSoundEnabled));
    }
  }

  function restoreMusicPosition() {
    if (
      !gameMusic ||
      !gameMusicTrack ||
      musicPositionRestored ||
      gameMusic.readyState < 1 ||
      !Number.isFinite(gameMusic.duration) ||
      gameMusic.duration <= 0
    ) {
      return false;
    }

    if (gameMusicTrack.id === "quiz") {
      gameMusic.currentTime = 0;
      musicPositionRestored = true;
      return true;
    }

    const storedPosition = Number(
      window.sessionStorage.getItem(getMusicPositionKey(gameMusicTrack.id, "time"))
    );
    let position = Number.isFinite(storedPosition) && storedPosition >= 0
      ? storedPosition
      : 0;
    const previousTrackId = window.sessionStorage.getItem(activeMusicTrackKey);
    const wasPlaying = window.sessionStorage.getItem(
      getMusicPositionKey(gameMusicTrack.id, "playing")
    ) === "true";
    const savedAt = Number(
      window.sessionStorage.getItem(getMusicPositionKey(gameMusicTrack.id, "saved-at"))
    );

    const canContinueTrack =
      gameMusicTrack.id === "nature" ||
      (gameMusicTrack.id === "epic" && previousTrackId === "epic");

    if (canContinueTrack && wasPlaying && Number.isFinite(savedAt) && savedAt > 0) {
      position += Math.max(0, (Date.now() - savedAt) / 1000);
    }

    gameMusic.currentTime = position % gameMusic.duration;
    musicPositionRestored = true;
    return true;
  }

  function saveMusicPosition(wasPlaying) {
    if (!gameMusic || !gameMusicTrack || !Number.isFinite(gameMusic.currentTime)) {
      return;
    }

    window.sessionStorage.setItem(activeMusicTrackKey, gameMusicTrack.id);
    window.sessionStorage.setItem(
      getMusicPositionKey(gameMusicTrack.id, "time"),
      String(gameMusic.currentTime)
    );
    window.sessionStorage.setItem(
      getMusicPositionKey(gameMusicTrack.id, "saved-at"),
      String(Date.now())
    );
    window.sessionStorage.setItem(
      getMusicPositionKey(gameMusicTrack.id, "playing"),
      String(wasPlaying && !gameMusic.paused)
    );
  }

  function cancelMusicFade() {
    if (gameMusicFadeFrame !== null) {
      window.cancelAnimationFrame(gameMusicFadeFrame);
      gameMusicFadeFrame = null;
    }
  }

  function fadeInMusic() {
    if (!gameMusic || !gameMusicEnabled) {
      return;
    }

    cancelMusicFade();
    const fadeStartedAt = window.performance.now();
    gameMusic.volume = 0;
    const updateVolume = function (now) {
      if (!gameMusicEnabled || gameMusic.paused) {
        gameMusicFadeFrame = null;
        return;
      }

      const progress = Math.max(0, Math.min(1, (now - fadeStartedAt) / 400));
      gameMusic.volume = musicVolume * progress;
      if (progress < 1) {
        gameMusicFadeFrame = window.requestAnimationFrame(updateVolume);
      } else {
        gameMusicFadeFrame = null;
      }
    };

    gameMusicFadeFrame = window.requestAnimationFrame(updateVolume);
  }

  function fadeOutMusicForNavigation() {
    if (!gameMusic || gameMusic.paused) {
      return;
    }

    cancelMusicFade();
    const startingVolume = gameMusic.volume;
    const fadeStartedAt = window.performance.now();
    const updateVolume = function (now) {
      if (gameMusic.paused) {
        gameMusicFadeFrame = null;
        return;
      }

      const progress = Math.max(0, Math.min(1, (now - fadeStartedAt) / 180));
      gameMusic.volume = startingVolume * (1 - progress);
      if (progress < 1) {
        gameMusicFadeFrame = window.requestAnimationFrame(updateVolume);
      } else {
        gameMusicFadeFrame = null;
      }
    };

    gameMusicFadeFrame = window.requestAnimationFrame(updateVolume);
  }

  function playTone(frequency, duration, volume, waveform, delay) {
    if (!gameAudioContext || !gameAudioMaster || gameAudioContext.state !== "running") {
      return;
    }

    const startTime = gameAudioContext.currentTime + (delay || 0);
    const endTime = startTime + duration;
    const oscillator = gameAudioContext.createOscillator();
    const envelope = gameAudioContext.createGain();
    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(frequency, startTime);
    envelope.gain.setValueAtTime(0.0001, startTime);
    envelope.gain.exponentialRampToValueAtTime(volume, startTime + Math.min(0.04, duration / 3));
    envelope.gain.exponentialRampToValueAtTime(0.0001, endTime);
    oscillator.connect(envelope);
    envelope.connect(gameAudioMaster);
    oscillator.start(startTime);
    oscillator.stop(endTime + 0.02);
  }

  function playButtonSound() {
    playTone(880, 0.075, 0.075, "sine", 0);
    playTone(1318.51, 0.095, 0.045, "sine", 0.045);
  }

  function reportAudioError(error) {
    gameAudioError = error instanceof Error ? error : new Error(String(error));
    updateAudioButton();
  }

  function activateClickAudio() {
    if (!AudioContextConstructor) {
      return Promise.resolve(false);
    }

    try {
      if (!gameAudioContext) {
        gameAudioContext = new AudioContextConstructor();
        gameAudioMaster = gameAudioContext.createGain();
        gameAudioMaster.gain.value = 0.24;
        gameAudioMaster.connect(gameAudioContext.destination);
      }
    } catch (error) {
      window.console.error("Button sounds could not be initialized.", error);
      return Promise.resolve(false);
    }

    if (gameAudioContext.state === "running") {
      return Promise.resolve(true);
    }
    return gameAudioContext.resume().then(function () {
      return true;
    }).catch(function (error) {
      if (error.name !== "NotAllowedError") {
        window.console.error("Button sounds could not be started.", error);
      }
      return false;
    });
  }

  function startMusicPlayback() {
    if (!gameMusicEnabled || !gameMusic) {
      return Promise.resolve(false);
    }
    if (!gameMusic.paused) {
      return Promise.resolve(true);
    }
    if (gameMusicStartPromise) {
      return gameMusicStartPromise;
    }

    cancelMusicFade();
    gameMusic.volume = 0;
    if (gameMusic.readyState >= 1) {
      restoreMusicPosition();
    }

    const metadataReady = gameMusic.readyState >= 1
      ? Promise.resolve()
      : new Promise(function (resolve, reject) {
        gameMusic.addEventListener("loadedmetadata", resolve, { once: true });
        gameMusic.addEventListener("error", function () {
          reject(new Error("The " + gameMusicTrack.name + " music file could not be loaded."));
        }, { once: true });
      });

    let playback;
    try {
      playback = gameMusic.play();
    } catch (error) {
      reportAudioError(error);
      return Promise.resolve(false);
    }

    const startPromise = Promise.all([playback, metadataReady]).then(function () {
      if (!gameMusicEnabled) {
        gameMusic.pause();
        return false;
      }
      if (!musicPositionRestored && !restoreMusicPosition()) {
        throw new Error("The music file did not provide a usable playback duration.");
      }
      fadeInMusic();
      return true;
    }).catch(function (error) {
      if (!gameMusicEnabled || error.name === "AbortError") {
        return false;
      }
      reportAudioError(error);
      return false;
    });

    gameMusicStartPromise = startPromise.then(function (ready) {
      gameMusicStartPromise = null;
      return ready;
    }, function (error) {
      gameMusicStartPromise = null;
      throw error;
    });
    return gameMusicStartPromise;
  }

  function activateGameAudio() {
    if (!gameMusicEnabled) {
      return Promise.resolve(false);
    }

    const musicPromise = startMusicPlayback();
    const effectsPromise = activateClickAudio();
    return Promise.all([musicPromise, effectsPromise]).then(function (results) {
      if (!results[0] || !gameMusicEnabled) {
        return false;
      }
      gameAudioError = null;
      window.sessionStorage.setItem(audioStartedKey, "true");
      updateAudioButton();
      return true;
    }).catch(function (error) {
      if (!gameMusicEnabled || error.name === "AbortError") {
        return false;
      }
      reportAudioError(error);
      return false;
    });
  }

  function initializeGameMusic() {
    const trackId = getMusicTrackId();
    gameMusicTrack = musicTracks[trackId];
    gameMusic = new Audio(gameMusicTrack.src);
    gameMusic.loop = true;
    gameMusic.preload = "auto";
    gameMusic.volume = 0;
    gameMusic.addEventListener("loadedmetadata", restoreMusicPosition);
    gameMusic.addEventListener("error", function () {
      reportAudioError(new Error("The " + gameMusicTrack.name + " music file could not be loaded."));
    });
    gameMusic.load();
  }

  function enableGameAudio() {
    gameMusicButton = document.createElement("button");
    gameMusicButton.className = "game-audio-toggle game-music-toggle";
    gameMusicButton.type = "button";
    gameSoundButton = document.createElement("button");
    gameSoundButton.className = "game-audio-toggle game-sound-toggle";
    gameSoundButton.type = "button";

    if (isEmbeddedGamePage) {
      gameMusicTrack = musicTracks[getMusicTrackId()];
      gameMusicButton.addEventListener("click", function () {
        window.parent.postMessage({ type: "persepolis-music-toggle" }, "*");
      });
      gameSoundButton.addEventListener("click", function () {
        window.parent.postMessage({ type: "persepolis-sound-toggle" }, "*");
      });
      window.addEventListener("message", function (event) {
        if (
          event.source !== window.parent ||
          !event.data ||
          event.data.type !== "persepolis-audio-state"
        ) {
          return;
        }
        if (typeof event.data.musicEnabled === "boolean") {
          gameMusicEnabled = event.data.musicEnabled;
        }
        if (typeof event.data.soundEnabled === "boolean") {
          gameSoundEnabled = event.data.soundEnabled;
        }
        gameAudioError = event.data.errorMessage
          ? new Error(event.data.errorMessage)
          : null;
        updateAudioButton();
      });
      document.body.appendChild(gameMusicButton);
      document.body.appendChild(gameSoundButton);
      updateAudioButton();

      function notifyAudioShell(force) {
        const message = {
          type: "persepolis-game-page",
          trackId: getMusicTrackId(),
          href: window.location.href,
          title: document.title
        };
        const notificationKey = message.trackId + "|" + message.href + "|" + message.title;
        if (!force && notifyAudioShell.lastNotification === notificationKey) {
          return;
        }
        notifyAudioShell.lastNotification = notificationKey;
        window.parent.postMessage({
          type: message.type,
          trackId: message.trackId,
          href: message.href,
          title: message.title
        }, "*");
      }

      notifyAudioShell();
      window.setTimeout(notifyAudioShell, 0);
      window.addEventListener("pageshow", function () {
        notifyAudioShell(true);
      });

      document.addEventListener("click", function (event) {
        const target = event.target;
        if (!(target instanceof Element)) {
          return;
        }
        const control = target.closest(
          "button, a[href], input[type='button'], input[type='submit'], [role='button']"
        );
        if (
          !control ||
          control.matches(":disabled") ||
          control === gameMusicButton ||
          control === gameSoundButton
        ) {
          return;
        }
        window.parent.postMessage({ type: "persepolis-audio-interaction" }, "*");
      }, true);
      return;
    }

    gameMusicButton.addEventListener("click", function () {
      gameMusicEnabled = !gameMusicEnabled;
      window.sessionStorage.setItem(musicSettingKey, String(gameMusicEnabled));

      if (!gameMusicEnabled) {
        saveMusicPosition(false);
        cancelMusicFade();
        if (gameMusic) {
          gameMusic.pause();
          gameMusic.volume = 0;
        }
      } else if (window.sessionStorage.getItem(audioStartedKey) === "true") {
        activateGameAudio();
      }
      updateAudioButton();
    });
    gameSoundButton.addEventListener("click", function () {
      gameSoundEnabled = !gameSoundEnabled;
      window.sessionStorage.setItem(soundSettingKey, String(gameSoundEnabled));
      updateAudioButton();
    });
    document.body.appendChild(gameMusicButton);
    document.body.appendChild(gameSoundButton);
    initializeGameMusic();
    updateAudioButton();

    window.addEventListener("pagehide", function () {
      saveMusicPosition(Boolean(gameMusic && !gameMusic.paused));
      cancelMusicFade();
    });

    document.addEventListener("click", function (event) {
      const target = event.target;
      if (!(target instanceof Element) || !gameSoundEnabled) {
        return;
      }
      const control = target.closest(
        "button, a[href], input[type='button'], input[type='submit'], [role='button']"
      );
      if (!control || control.matches(":disabled")) {
        return;
      }
      activateGameAudio().then(function (ready) {
        if (ready && gameSoundEnabled) {
          playButtonSound();
        }
      });
    });

    if (
      gameMusicEnabled &&
      window.sessionStorage.getItem(audioStartedKey) === "true"
    ) {
      activateGameAudio();
    }
  }

  const style = document.createElement("style");
  style.textContent =
    ".game-score{position:fixed;top:12px;right:12px;z-index:1000;padding:10px 14px;" +
    "color:#fff;background:#1e3a8a;border:2px solid #fff;border-radius:0;" +
    "font:bold 16px 'Times New Roman',serif}" +
    "@keyframes game-score-pulse{50%{transform:scale(1.12);box-shadow:0 0 0 5px rgba(255,255,255,.25)}}" +
    ".game-score.game-score-pulse{animation:game-score-pulse 420ms ease-out}" +
    "@media(prefers-reduced-motion:reduce){.game-score.game-score-pulse{animation:none}}";
  document.head.appendChild(style);

  if (
    !document.body.classList.contains("game-ending") &&
    !document.body.classList.contains("game-complete-page")
  ) {
    const display = document.createElement("div");
    display.className = "game-score";
    display.setAttribute("role", "status");
    display.setAttribute("aria-live", "polite");
    document.body.appendChild(display);
    scoreDisplays.push(display);
    refreshScore();
  }

  window.PersepolisGame = {
    addScore: addScore,
    formatButtonLabel: formatButtonLabel,
    formatAnswerChoice: formatAnswerChoice,
    getThemeProgress: getThemeProgress,
    getGameProgress: getGameProgress,
    getScore: readScore,
    getStats: getStats,
    finalizeGame: finalizeGame,
    markQuizComplete: function (themeId, sceneId) {
      return updateThemeProgress(themeId, sceneId, "completed");
    },
    markSceneVisited: function (themeId, sceneId) {
      return updateThemeProgress(themeId, sceneId, "visited");
    },
    markSceneExplored: function (themeId, sceneId) {
      return updateThemeProgress(themeId, sceneId, "explored");
    },
    recordAnswer: recordAnswer,
    resetGame: resetGame
  };

  enableGameProgressMeter();
  enableGameAudio();
  enableHomeNotice();
  enableFinalResultsNotice();
  enableStartGame();
  enablePageTransitions();
}());
