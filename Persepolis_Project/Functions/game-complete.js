(function () {
  "use strict";

  const content = document.getElementById("completion-content");
  const errorPanel = document.getElementById("completion-error");
  const errorMessage = document.getElementById("completion-error-message");

  try {
    const progress = window.PersepolisGame.getGameProgress();
    if (!progress.isComplete) {
      errorMessage.textContent =
        "Complete all scenes and their quizzes before opening the celebration.";
      errorPanel.hidden = false;
      return;
    }

    content.hidden = false;
    const confetti = document.getElementById("completion-confetti");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#6366f1", "#a855f7"];
    const pieces = document.createDocumentFragment();

    for (let index = 0; index < 72; index += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.backgroundColor = colors[index % colors.length];
      piece.style.animationDelay = Math.random() * 2.4 + "s";
      piece.style.animationDuration = 3.2 + Math.random() * 2.8 + "s";
      if (reduceMotion) {
        piece.style.top = Math.random() * 100 + "vh";
      }
      pieces.appendChild(piece);
    }

    confetti.appendChild(pieces);
  } catch (error) {
    errorMessage.textContent = "Game progress could not be loaded: " + error.message;
    errorPanel.hidden = false;
  }
}());
