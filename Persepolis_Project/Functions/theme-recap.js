(function () {
  "use strict";

  const content = document.getElementById("theme-recap-content");
  const themeId = new URLSearchParams(window.location.search).get("theme");
  const themes = window.PersepolisThemeContent;
  const theme = themes.find(function (item) { return item.id === themeId; });

  function addTextElement(parent, tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    element.textContent = text;
    parent.appendChild(element);
    return element;
  }

  function addLink(parent, href, text) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    parent.appendChild(link);
  }

  if (!theme) {
    document.title = "Theme Recap | Persepolis Game";
    addTextElement(content, "h1", "", "Theme recap unavailable");
    addTextElement(content, "p", "", "Choose Community, War, Law, or Class to view its recap.");
    addLink(content, "Persepolis_Themes.html", "Back to Themes");
    return;
  }

  document.title = theme.title + " Recap | Persepolis Game";
  addTextElement(content, "p", "recap-kicker", "THEME RECAP");
  addTextElement(content, "h1", "recap-title", theme.title + " recap");
  addTextElement(content, "p", "recap-intro", "Key ideas from this theme and the current session results are summarized below.");

  let progress;
  let stats;
  try {
    progress = window.PersepolisGame.getThemeProgress(themeId);
    stats = window.PersepolisGame.getStats();
  } catch (error) {
    addTextElement(content, "p", "progress-warning", "The results could not be loaded: " + error.message);
    addLink(content, "Persepolis_Themes.html", "Back to Themes");
    return;
  }

  const completed = addTextElement(
    content,
    "p",
    "recap-progress",
    progress.completed.length + " of 4 scene quizzes complete"
  );
  completed.setAttribute("role", "status");

  const statsSection = document.createElement("section");
  statsSection.className = "recap-stats comic-panel";
  statsSection.setAttribute("aria-label", "Game session results");
  [
    { label: "Score", value: stats.score },
    { label: "Correct", value: stats.correct },
    { label: "Incorrect", value: stats.incorrect }
  ].forEach(function (stat) {
    const item = document.createElement("div");
    item.className = "recap-stat";
    addTextElement(item, "span", "", stat.label);
    addTextElement(item, "strong", "", String(stat.value));
    statsSection.appendChild(item);
  });
  content.appendChild(statsSection);

  const ideasSection = document.createElement("section");
  ideasSection.className = "recap-ideas comic-panel";
  addTextElement(ideasSection, "h2", "", "Key ideas");
  const ideas = document.createElement("ol");
  theme.insights.forEach(function (insight) {
    addTextElement(ideas, "li", "", insight.text);
  });
  ideasSection.appendChild(ideas);
  content.appendChild(ideasSection);

  const actions = document.createElement("nav");
  actions.className = "recap-actions";
  actions.setAttribute("aria-label", "Recap navigation");
  addLink(actions, theme.scenesUrl, "Replay This Theme");
  addLink(actions, "Persepolis_Themes.html", "Back to Themes");
  content.appendChild(actions);
}());
