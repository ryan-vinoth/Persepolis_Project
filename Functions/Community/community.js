(function () {
  "use strict";

  const sceneIds = ["1", "2", "3", "4"];
  const themeId = "community";
  const sceneTitles = {
    "1": "The Illusion of Freedom",
    "2": "Airport Goodbye",
    "3": "The Prison Visit",
    "4": "Marji's First Party"
  };
  const quizQuestionCount = 4;
  const feedbackDelay = 2800;
  const sceneInsights = {
    "1": "Her family's optimism about the new regime contrasts with Marji's vigilance, with the serpent signifying oppression.",
    "2": "Marji's departure for Vienna reveals the family's grief, showing how problems remain in Iran after she leaves.",
    "3": "Uncle Anoosh's sadness before his execution and hope for the elimination of social classes are shared by Marji.",
    "4": "Marji's first party contrasts her happiness with the deaths of poor boys in war, emphasizing her shame and criticism of the regime."
  };
  const sceneImageFiles = {
    "1": "Community_Scene1.png",
    "2": "Community_Scene2.png",
    "3": "Community_Scene3.png",
    "4": "Community_Scene4.jpg"
  };
  const sceneSourcePages = {
    "1": 43,
    "2": 153,
    "3": 69,
    "4": 102
  };
  const characterHotspotPositions = {
    "1": {
      "Marji's Father": { x: 15, y: 28 },
      "Marji": { x: 23, y: 58 },
      "Marji's Mother": { x: 43, y: 52 }
    },
    "2": {
      "Marji": { x: 44, y: 26 },
      "Marji's Mother": { x: 22, y: 24 },
      "Marji's Father": { x: 14, y: 23 }
    },
    "3": {
      "Uncle Anoosh": { x: 17, y: 28 },
      "Marji": { x: 28, y: 33 }
    },
    "4": {
      "Marji": { x: 58, y: 79 }
    }
  };
  const description = {
    "1": `Marji's Father: His upright stature and closed eyes indicate his confident stance. The frame highlights his optimism that the new regime would be better than the old regime. His dominance over the frame shows how this was the prevalent view. His eyes are closed, showing that he is seemingly not vigilant but is enjoying their new freedom. His transition to talking about politics and sentiment not matching shows that he believes government actions were made mainly to gain power, foreshadowing the oppressive nature of the new regime.

Marji: Despite understanding the reason for the celebration around her, she frowns towards the reader. She is the only one in this frame to be drawn with open eyes and an upright, bold stance. The words and pictures form a parallel combination, contrasting each other, and this makes the emphasis on Marji more prominent. After learning about Iran's place in the world, it can be inferred that she is deeply thinking about what lies next. In the next scene, she is thoughtful, wondering if sentiment played a role in the Shah's acceptance in Egypt. She is portrayed as one who understands the meaning of the serpent, inferring that the new regime is oppressive and can infiltrate into their close knit family.

Marji's Mother: She is sitting in a chair and smiling, enjoying the fact that the Shah has been overthrown. The serpent coiled around the scene is shown to be targeting her, but she does not realize it. This shows how the new regime's tactics would come as a surprise to everyone, despite the optimistic viewpoint of Marji's Father.`,
    "2": `Marji: As she leaves for Vienna, she stares at her parents with open eyes, telling them to "go on". Her body is rigid and full of shock, shown how she is paralyzed by fear. She then looks down, with her eyes becoming a straight, dark line as her face is submerged underneath her veil. This scene uses a moment-to-moment transition, emphasizing small movements and recurring details to slow down the pacing (McCloud 70). It increases the emphasis on the darkness she encounters. The scene's decreased realism makes her look less human and more grieved, emphasizing her worries on living without her parents in a new country. The final scene depicts her mother fainting. Fear is now the only emotion on her face as she breaks out of her shock.

Marji's Mother: She is initially upright and smiling broadly at Marji. However, the next scene transitions to her fainting. This highlights how her sadness overpowers her happiness. She was overcome by the fact that they would not meet for a long time. This juxtaposition makes the scene more unpredictable and makes Marji more worried about her family.

Marji's Father: He is the only character shown with a static emotion. His lack of expression throughout the scene shows the balance between both his happiness and sadness for Marji. His face is submerged in darkness as he turns away from Marji. He then carries Marji's mother after she faints. This suggests the family's focus is no longer on Marji. This highlights how there are still problems in Iran after Marji leaves.`,
    "3": `Uncle Anoosh: Despite his inner turmoil prior to his execution, his emotions are clear in each scene. In the first and fourth scenes, when talking about Marji, he is deeply grieved. He is primarily sad that he will leave her and would not be able to have the happy times they spent together ever again. However, he is happy in the second and third scenes. His bread swan symbolizes his optimism that social classes would be eliminated.

Marji: She is sad in all of the scenes, with her eyes closed when Uncle Anoosh is talking about her. The slow nature of these moment-to-moment transitions highlights her continued sadness (McCloud 70). Actions are not emphasized against the black background, making the scene more serene. However, her eyes open with curiosity in the second and third frames. This shows how she shares in both Uncle Anoosh's grief and optimism.`,
    "4": `Marji: This scene incorporates a fast-paced scene-to-scene transition, moving across great distances of time and space (McCloud 71). It depicts poor boys being killed in a war and then transitions to Marji celebrating at her first party. This juxtaposition highlights her shame and gives a reason why it is difficult for her to enjoy herself when the poor are suffering. However, Marji is drawn with a big smile on her face. The scene focuses on her happiness, not her guilt. This emphasis shows how her rebellion against social standards is a way of criticizing the regime's actions.`
  };
  const questionsByScene = {
    "1": [
      {
        prompt: "What does Marji's father hope about the new regime?",
        choices: [
          "That it will be better than the old regime.",
          "That the family will leave Iran immediately.",
          "That politics will disappear.",
          "That the Shah will return."
        ],
        correctIndex: 0
      },
      {
        prompt: "What expression makes Marji stand out in the scene?",
        choices: [
          "She is frowning while the others celebrate.",
          "She is laughing with her eyes closed.",
          "She is asleep in a chair.",
          "She is looking away from her family."
        ],
        correctIndex: 0
      },
      {
        prompt: "How does Marji's mother react to the Shah being overthrown?",
        choices: [
          "She smiles and enjoys the celebration.",
          "She immediately leaves the country.",
          "She argues with Marji's father.",
          "She notices the serpent and runs away."
        ],
        correctIndex: 0
      },
      {
        prompt: "What does the serpent suggest about the new regime?",
        choices: [
          "It may become oppressive and affect the family.",
          "It will protect the family from all danger.",
          "It represents Marji's trip to Vienna.",
          "It means the family is moving to a new home."
        ],
        correctIndex: 0
      }
    ],
    "2": [
      {
        prompt: "Where is Marji going when she says goodbye to her parents?",
        choices: [
          "Vienna.",
          "Egypt.",
          "France.",
          "The countryside."
        ],
        correctIndex: 0
      },
      {
        prompt: "How does Marji first react to leaving her parents?",
        choices: [
          "She looks shocked and frozen with fear.",
          "She laughs and runs ahead.",
          "She calmly waves without looking back.",
          "She becomes angry and refuses to leave."
        ],
        correctIndex: 0
      },
      {
        prompt: "What happens to Marji's mother in the scene?",
        choices: [
          "She faints after saying goodbye.",
          "She boards the plane with Marji.",
          "She leaves before Marji arrives.",
          "She argues with the airport staff."
        ],
        correctIndex: 0
      },
      {
        prompt: "What does Marji's father's calm expression suggest?",
        choices: [
          "He is balancing hope for Marji with sadness about her leaving.",
          "He is not aware that Marji is leaving.",
          "He is excited to leave Iran himself.",
          "He believes nothing will change in Iran."
        ],
        correctIndex: 0
      }
    ],
    "3": [
      {
        prompt: "What is happening to Uncle Anoosh in this scene?",
        choices: [
          "He is facing execution.",
          "He is moving to Vienna.",
          "He is celebrating at a party.",
          "He is meeting Marji's parents for the first time."
        ],
        correctIndex: 0
      },
      {
        prompt: "What does Uncle Anoosh make for Marji?",
        choices: [
          "A bread swan.",
          "A paper airplane.",
          "A necklace.",
          "A birthday cake."
        ],
        correctIndex: 0
      },
      {
        prompt: "What future does Uncle Anoosh hope for?",
        choices: [
          "A future where social classes are eliminated.",
          "A future where Marji never asks questions.",
          "A future where everyone leaves Iran.",
          "A future where the Shah returns."
        ],
        correctIndex: 0
      },
      {
        prompt: "How does Marji feel as she listens to Uncle Anoosh?",
        choices: [
          "She is sad, but also curious in some moments.",
          "She is bored and ignores him.",
          "She is angry with him throughout.",
          "She is happy in every frame."
        ],
        correctIndex: 0
      }
    ],
    "4": [
      {
        prompt: "What is Marji celebrating in this scene?",
        choices: [
          "Her first party.",
          "Her departure for Vienna.",
          "The Shah's return.",
          "Uncle Anoosh's visit."
        ],
        correctIndex: 0
      },
      {
        prompt: "What is happening to many poor boys Marji's age during the war?",
        choices: [
          "They are being killed.",
          "They are traveling to Vienna.",
          "They are attending Marji's party.",
          "They are joining Marji's family."
        ],
        correctIndex: 0
      },
      {
        prompt: "What feeling does this contrast create for Marji?",
        choices: [
          "Shame about celebrating while others are suffering.",
          "Pride that she is wealthier than everyone.",
          "Anger that her party is too small.",
          "Relief that the war is over."
        ],
        correctIndex: 0
      },
      {
        prompt: "According to the description, what does Marji's rebellion criticize?",
        choices: [
          "The regime's actions and social standards.",
          "Her friends' choice of music.",
          "Her family's decision to travel.",
          "The way the party is decorated."
        ],
        correctIndex: 0
      }
    ]
  };
  const scenes = sceneIds.map(function (id) {
    const number = Number(id);
    const title = sceneTitles[id];
    return {
      id: id,
      title: title,
      imagePath: sceneImageFiles[id],
      imageFile: sceneImageFiles[id] || "Community_Scene" + number + ".png",
      description: description[id] || "Replace this placeholder with a detailed description of " + title +
        " and how it connects to the Community theme.",
      questions: questionsByScene[id]
    };
  });

  function selectedScene() {
    const id = new URLSearchParams(window.location.search).get("scene");
    return scenes.find(function (scene) {
      return scene.id === id;
    });
  }

  function updateSceneBreadcrumb(scene) {
    const sceneName = scene ? scene.title : "Scene not found";
    const sceneBreadcrumb = document.getElementById("scene-breadcrumb");
    const quizBreadcrumb = document.getElementById("quiz-breadcrumb");

    if (scene) {
      const quizSuffix = document.body.classList.contains("community-quiz") ? " Quiz" : "";
      document.title = scene.title + quizSuffix + " | Persepolis Game";
    }

    if (sceneBreadcrumb) {
      sceneBreadcrumb.textContent = sceneName;
    }
    if (quizBreadcrumb) {
      quizBreadcrumb.textContent = sceneName + " Quiz";
    }
  }

  function addLink(parent, href, text) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    parent.appendChild(link);
  }

  function addSceneNavigation(parent, scene, showQuizLink) {
    const navigation = document.createElement("nav");
    addLink(navigation, "Persepolis_Themes_Community.html", "Back to Community Scenes");
    addLink(navigation, "../Persepolis_Themes.html", "Back to Themes");
    parent.appendChild(navigation);

    if (scene && showQuizLink) {
      addLink(
        navigation,
        "Community_Scene1_Quiz.html?scene=" + scene.id,
        "Take This Scene's Quiz"
      );
    }
  }

  function getCharacterDescriptions(scene) {
    return scene.description.split(/\r?\n\s*\r?\n/).map(function (paragraph, index) {
      const separator = paragraph.indexOf(":");
      if (separator === -1) {
        return {
          name: "Character " + (index + 1),
          description: paragraph.trim()
        };
      }

      return {
        name: paragraph.slice(0, separator).trim(),
        description: paragraph.slice(separator + 1).trim()
      };
    });
  }

  function renderSceneList() {
    const list = document.getElementById("community-scenes");
    if (!list) {
      return;
    }

    const progressSummary = document.getElementById("theme-progress");
    let progress;
    try {
      progress = window.PersepolisGame.getThemeProgress(themeId);
    } catch (error) {
      if (progressSummary) {
        progressSummary.textContent = "Scene progress is unavailable: " + error.message;
      }
      return;
    }

    if (progressSummary) {
      progressSummary.textContent =
        progress.explored.length + " of " + sceneIds.length + " scenes explored | " +
        progress.completed.length + " of " + sceneIds.length + " quizzes complete";
    }

    scenes.forEach(function (scene) {
      const link = document.createElement("a");
      link.className = "scene-card";
      link.href = "Community_Scene1.html?scene=" + scene.id;

      if (scene.imagePath) {
        const image = document.createElement("img");
        image.className = "scene-image";
        image.src = scene.imagePath;
        image.alt = scene.title;
        link.appendChild(image);
      } else {
        const picture = document.createElement("div");
        picture.className = "picture-placeholder";
        picture.setAttribute("role", "img");
        picture.setAttribute("aria-label", "Image placeholder for " + scene.title);
        picture.textContent = "Add image: " + scene.imageFile;
        link.appendChild(picture);
      }

      const title = document.createElement("strong");
      title.textContent = scene.title;
      link.appendChild(title);

      const progressBadge = document.createElement("span");
      progressBadge.className = "scene-progress-badge";
      if (progress.completed.includes(scene.id)) {
        progressBadge.classList.add("is-complete");
        progressBadge.textContent = "Quiz complete";
      } else if (progress.explored.includes(scene.id)) {
        progressBadge.classList.add("is-explored");
        progressBadge.textContent = "Explored";
      } else {
        progressBadge.textContent = "Not explored";
      }
      link.appendChild(progressBadge);
      list.appendChild(link);
    });

    if (progress.completed.length === sceneIds.length) {
      const recapLink = document.createElement("a");
      recapLink.className = "back-link theme-recap-link";
      recapLink.href = "../Theme_Recap.html?theme=" + themeId;
      recapLink.textContent = "View Theme Recap";
      const actions = document.getElementById("scene-list-actions");
      actions.classList.add("has-multiple-actions");
      actions.appendChild(recapLink);
    }
  }

  function enableKeyboardActivation(button) {
    button.addEventListener("keydown", function (event) {
      if ((event.key === "Enter" || event.key === " ") && !event.repeat) {
        event.preventDefault();
        button.click();
      }
    });
  }

  function createObservationActivity(character, description, onObservationSelected) {
    const activity = document.createElement("div");
    activity.className = "scene-observation";
    let observationSelected = false;

    const prompt = document.createElement("p");
    prompt.className = "scene-observation-prompt";
    prompt.textContent = "What stands out first?";
    activity.appendChild(prompt);

    const choices = document.createElement("div");
    choices.className = "scene-observation-choices";
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", "Choose a visual detail to notice");
    const options = ["Expression", "Gesture or Posture", "Contrast or Symbol"];
    const feedback = document.createElement("p");
    feedback.className = "scene-observation-feedback";
    feedback.setAttribute("aria-live", "polite");
    feedback.hidden = true;

    options.forEach(function (option) {
      const button = document.createElement("button");
      button.className = "scene-observation-choice";
      button.type = "button";
      enableKeyboardActivation(button);
      button.textContent = window.PersepolisGame.formatButtonLabel(option);
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", function () {
        choices.querySelectorAll("button").forEach(function (choice) {
          choice.classList.remove("is-selected");
          choice.setAttribute("aria-pressed", "false");
        });
        button.classList.add("is-selected");
        button.setAttribute("aria-pressed", "true");
        feedback.textContent =
          "The selected detail is " + option.toLowerCase() +
          ". This detail can be compared with the interpretation below.";
        feedback.hidden = false;
        description.textContent = character.description;
        description.hidden = false;
        if (!observationSelected) {
          observationSelected = true;
          onObservationSelected(character);
        }
      });
      choices.appendChild(button);
    });

    activity.appendChild(choices);
    activity.appendChild(feedback);
    return activity;
  }

  function renderScenePage() {
    const content = document.getElementById("scene-content");
    if (!content) {
      return;
    }

    const scene = selectedScene();
    updateSceneBreadcrumb(scene);
    if (!scene) {
      content.innerHTML = "<h1>Scene not found</h1><p>Choose one of the four Community scenes.</p>";
      addLink(content, "Persepolis_Themes_Community.html", "Back to Community Scenes");
      return;
    }

    const heading = document.createElement("h1");
    heading.textContent = scene.title;
    content.appendChild(heading);

    const characterDescriptions = getCharacterDescriptions(scene);
    const exploredCharacters = new Set();
    let sceneExplorationComplete = false;
    const progressNote = document.createElement("p");
    progressNote.className = "scene-progress-note";
    try {
      const progress = window.PersepolisGame.getThemeProgress(themeId);
      sceneExplorationComplete = progress.explored.includes(scene.id);
      progressNote.textContent = sceneExplorationComplete
        ? "Character exploration complete"
        : "Character exploration in progress";
    } catch (error) {
      progressNote.textContent = "Scene progress could not be saved: " + error.message;
      progressNote.classList.add("progress-warning");
    }
    content.appendChild(progressNote);

    function completeCharacterObservation(character) {
      if (sceneExplorationComplete) {
        return;
      }
      exploredCharacters.add(character.name);
      if (exploredCharacters.size < characterDescriptions.length) {
        progressNote.textContent = exploredCharacters.size + " of " + characterDescriptions.length +
          " character observations complete";
        return;
      }

      try {
        window.PersepolisGame.markSceneExplored(themeId, scene.id);
        sceneExplorationComplete = true;
        progressNote.textContent = "Character exploration complete";
      } catch (error) {
        progressNote.textContent = "Scene progress could not be saved: " + error.message;
        progressNote.classList.add("progress-warning");
      }
    }

    const descriptionName = document.createElement("h2");
    descriptionName.className = "character-description-name";
    descriptionName.id = "selected-character-name";
    descriptionName.textContent = "Character description";

    const characterDescription = document.createElement("p");
    characterDescription.className = "character-description";
    characterDescription.id = "selected-character-description";
    characterDescription.textContent = "Click on a character to get started.";

    const observationContainer = document.createElement("div");
    observationContainer.className = "scene-observation-container";
    observationContainer.hidden = true;

    if (scene.imagePath) {
      const imageFrame = document.createElement("div");
      imageFrame.className = "character-scene";

      const image = document.createElement("img");
      image.className = "scene-image";
      image.src = scene.imagePath;
      image.alt = scene.title;
      imageFrame.appendChild(image);

      characterDescriptions.forEach(function (character) {
        const position = characterHotspotPositions[scene.id][character.name];
        const hotspot = document.createElement("button");
        hotspot.className = "character-hotspot";
        hotspot.type = "button";
        enableKeyboardActivation(hotspot);
        hotspot.style.left = position.x + "%";
        hotspot.style.top = position.y + "%";
        hotspot.setAttribute(
          "aria-label",
          window.PersepolisGame.formatButtonLabel(
            "Explore " + character.name +
            " and choose an observation before reading the description"
          )
        );
        hotspot.setAttribute("aria-pressed", "false");

        const label = document.createElement("span");
        label.className = "character-hotspot-label";
        label.setAttribute("aria-hidden", "true");
        label.textContent = character.name;
        hotspot.appendChild(label);

        hotspot.addEventListener("click", function () {
          imageFrame.querySelectorAll(".character-hotspot").forEach(function (button) {
            button.classList.remove("is-selected");
            button.setAttribute("aria-pressed", "false");
          });
          hotspot.classList.add("is-selected");
          hotspot.setAttribute("aria-pressed", "true");
          descriptionName.textContent = character.name;
          characterDescription.textContent = "";
          characterDescription.hidden = true;
          observationContainer.replaceChildren(
            createObservationActivity(character, characterDescription, completeCharacterObservation)
          );
          observationContainer.hidden = false;
        });

        imageFrame.appendChild(hotspot);
      });

      content.appendChild(imageFrame);
      const imageCaption = document.createElement("p");
      imageCaption.className = "scene-image-caption";
      imageCaption.textContent =
        scene.title + " (Satrapi " + sceneSourcePages[scene.id] + ")";
      content.appendChild(imageCaption);
    } else {
      const imagePlaceholder = document.createElement("div");
      imagePlaceholder.className = "scene-image-placeholder";
      imagePlaceholder.setAttribute("role", "img");
      imagePlaceholder.setAttribute("aria-label", "Image placeholder for " + scene.title);
      imagePlaceholder.textContent = "Add image: " + scene.imageFile;
      content.appendChild(imagePlaceholder);
    }

    const descriptionPanel = document.createElement("section");
    descriptionPanel.className = "character-description-panel";
    descriptionPanel.setAttribute("aria-live", "polite");
    descriptionPanel.setAttribute("aria-atomic", "true");
    descriptionPanel.appendChild(descriptionName);
    descriptionPanel.appendChild(observationContainer);
    descriptionPanel.appendChild(characterDescription);
    content.appendChild(descriptionPanel);

    addSceneNavigation(content, scene, true);
  }

  function shuffle(items) {
    const shuffled = items.slice();
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const otherIndex = Math.floor(Math.random() * (index + 1));
      const temporary = shuffled[index];
      shuffled[index] = shuffled[otherIndex];
      shuffled[otherIndex] = temporary;
    }
    return shuffled;
  }

  function shuffleChoices(question) {
    const choices = question.choices.map(function (text, index) {
      return {
        text: text,
        isCorrect: index === question.correctIndex
      };
    });
    const shuffledChoices = shuffle(choices);

    return {
      prompt: question.prompt,
      choices: shuffledChoices.map(function (choice) {
        return choice.text;
      }),
      correctIndex: shuffledChoices.findIndex(function (choice) {
        return choice.isCorrect;
      })
    };
  }

  function renderQuizPage() {
    const content = document.getElementById("quiz-content");
    if (!content) {
      return;
    }

    const scene = selectedScene();
    updateSceneBreadcrumb(scene);
    if (!scene) {
      content.innerHTML = "<h1>Quiz not found</h1><p>Choose a Community scene before starting its quiz.</p>";
      addLink(content, "Persepolis_Themes_Community.html", "Back to Community Scenes");
      return;
    }

    const questions = shuffle(scene.questions)
      .slice(0, quizQuestionCount)
      .map(shuffleChoices);
    let questionIndex = 0;
    let themeComplete = false;
    let gameComplete = false;

    function createProgressIndicator() {
      const progress = document.createElement("div");
      progress.className = "quiz-progress-track";
      progress.setAttribute("role", "progressbar");
      progress.setAttribute("aria-label", "Quiz progress");
      progress.setAttribute("aria-valuemin", "1");
      progress.setAttribute("aria-valuemax", String(questions.length));
      progress.setAttribute("aria-valuenow", String(questionIndex + 1));

      questions.forEach(function (_, index) {
        const segment = document.createElement("span");
        segment.className = "quiz-progress-segment";
        if (index < questionIndex) {
          segment.classList.add("is-complete");
        } else if (index === questionIndex) {
          segment.classList.add("is-current");
        }
        progress.appendChild(segment);
      });

      return progress;
    }

    function renderFeedback(isCorrect, question, scoreMessage) {
      content.replaceChildren();
      content.className = "quiz-screen quiz-feedback " +
        (isCorrect ? "quiz-feedback-correct" : "quiz-feedback-incorrect") +
        " quiz-step-enter";
      content.setAttribute("role", "status");
      content.setAttribute("aria-live", "polite");

      content.appendChild(createProgressIndicator());

      const heading = document.createElement("h1");
      heading.className = "quiz-feedback-heading";
      heading.textContent = isCorrect ? "Correct!" : "Incorrect";
      content.appendChild(heading);

      if (!isCorrect) {
        const answer = document.createElement("p");
        answer.className = "quiz-feedback-answer";
        answer.textContent =
          "Correct answer: " +
          window.PersepolisGame.formatAnswerChoice(question.choices[question.correctIndex]);
        content.appendChild(answer);
      }

      if (!scoreMessage) {
        const scoreChange = document.createElement("p");
        scoreChange.className = isCorrect ? "quiz-score-earned" : "quiz-score-deducted";
        scoreChange.textContent = isCorrect ? "+10 points" : "-5 points";
        content.appendChild(scoreChange);
      }

      if (scoreMessage) {
        const scoreNotice = document.createElement("p");
        scoreNotice.className = "quiz-score-notice";
        scoreNotice.textContent = scoreMessage;
        content.appendChild(scoreNotice);
      }

      const explanation = document.createElement("p");
      explanation.className = "quiz-feedback-explanation";
      explanation.textContent = "Scene insight: " + sceneInsights[scene.id];
      content.appendChild(explanation);

      const countdown = document.createElement("div");
      countdown.className = "quiz-feedback-countdown";
      countdown.setAttribute("aria-hidden", "true");
      const countdownFill = document.createElement("div");
      countdownFill.className = "quiz-feedback-countdown-fill";
      countdownFill.style.animationDuration = feedbackDelay + "ms";
      countdown.appendChild(countdownFill);
      content.appendChild(countdown);

      const next = document.createElement("p");
      next.className = "quiz-next-message";
      next.textContent = questionIndex + 1 === questions.length
        ? (gameComplete
          ? "Opening the celebration..."
          : (themeComplete ? "Opening the theme recap..." : "Returning to themes..."))
        : "Next question...";
      content.appendChild(next);

      window.setTimeout(function () {
        questionIndex += 1;
        if (questionIndex === questions.length) {
          function returnToThemes() {
            if (gameComplete) {
              window.location.assign("../Game_Complete.html");
              return;
            }
            window.location.assign(themeComplete
              ? "../Theme_Recap.html?theme=" + themeId
              : "../Persepolis_Themes.html");
          }

          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            returnToThemes();
          } else {
            document.body.classList.add("page-leaving");
            window.setTimeout(returnToThemes, 180);
          }
          return;
        }
        renderQuestion();
      }, feedbackDelay);
    }

    function renderQuestion() {
      const question = questions[questionIndex];
      content.replaceChildren();
      content.className = "quiz-screen quiz-question-screen quiz-step-enter";
      content.removeAttribute("role");
      content.removeAttribute("aria-live");

      const progress = document.createElement("p");
      progress.className = "quiz-progress";
      progress.textContent = "Question " + (questionIndex + 1) + " of " + questions.length;
      content.appendChild(progress);
      content.appendChild(createProgressIndicator());

      const heading = document.createElement("h1");
      heading.className = "quiz-question";
      heading.textContent = question.prompt;
      content.appendChild(heading);

      const choices = document.createElement("div");
      choices.className = "quiz-choices";
      question.choices.forEach(function (choice, choiceIndex) {
        const button = document.createElement("button");
        button.className = "quiz-choice";
        button.type = "button";
        button.textContent = window.PersepolisGame.formatAnswerChoice(choice);
        button.addEventListener("click", function () {
          let scoreMessage = "";
          try {
            window.PersepolisGame.recordAnswer(choiceIndex === question.correctIndex);
          } catch (error) {
            scoreMessage = "The result could not be saved: " + error.message;
          }
          if (questionIndex === questions.length - 1) {
            try {
              const progress = window.PersepolisGame.markQuizComplete(themeId, scene.id);
              themeComplete = progress.completed.length === sceneIds.length;
            } catch (error) {
              const progressMessage = "Scene completion could not be saved: " + error.message;
              scoreMessage = scoreMessage
                ? scoreMessage + " " + progressMessage
                : progressMessage;
            }
            try {
              gameComplete = window.PersepolisGame.getGameProgress().isComplete;
            } catch (error) {
              const progressMessage = "Game progress could not be loaded: " + error.message;
              scoreMessage = scoreMessage
                ? scoreMessage + " " + progressMessage
                : progressMessage;
            }
          }
          renderFeedback(choiceIndex === question.correctIndex, question, scoreMessage);
        });
        choices.appendChild(button);
      });
      content.appendChild(choices);
    }

    renderQuestion();
  }

  renderSceneList();
  renderScenePage();
  renderQuizPage();
}());
