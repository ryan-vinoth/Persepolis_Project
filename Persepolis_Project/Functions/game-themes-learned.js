(function () {
  "use strict";

  const header = document.getElementById("learned-theme-header");
  const grid = document.getElementById("learned-theme-grid");
  const emptyMessage = document.getElementById("learned-theme-empty");
  const actions = document.getElementById("learned-theme-actions");
  const errorPanel = document.getElementById("learned-theme-error");
  const errorMessage = document.getElementById("learned-theme-error-message");

  function addText(parent, tagName, text) {
    const element = document.createElement(tagName);
    element.textContent = text;
    parent.appendChild(element);
  }

  try {
    window.PersepolisThemeContent.forEach(function (theme) {
      const progress = window.PersepolisGame.getThemeProgress(theme.id);
      const learnedScenes = new Set(progress.explored.concat(progress.completed));
      const insights = theme.insights.filter(function (insight) {
        return learnedScenes.has(insight.sceneId);
      });
      if (insights.length === 0) {
        return;
      }

      const card = document.createElement("section");
      card.className = "learned-theme-card comic-panel";
      const heading = document.createElement("h2");
      heading.textContent = theme.title;
      card.appendChild(heading);

      const ideas = document.createElement("ol");
      insights.forEach(function (insight) {
        addText(ideas, "li", insight.text);
      });
      card.appendChild(ideas);
      grid.appendChild(card);
    });

    header.hidden = false;
    grid.hidden = grid.childElementCount === 0;
    emptyMessage.hidden = grid.childElementCount !== 0;
    actions.hidden = false;
  } catch (error) {
    errorMessage.textContent = error.message;
    errorPanel.hidden = false;
  }
}());
