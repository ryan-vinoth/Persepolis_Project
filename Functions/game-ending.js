(function () {
  "use strict";

  const error = document.getElementById("ending-error");
  const chart = document.getElementById("ending-chart");

  function setText(id, value) {
    document.getElementById(id).textContent = value;
  }

  function renderChart(stats) {
    const scale = Math.max(stats.questionsAnswered, stats.correct, stats.incorrect, 1);
    const measures = [
      { label: "Total questions", value: stats.questionsAnswered, className: "is-total" },
      { label: "Correct", value: stats.correct, className: "is-correct" },
      { label: "Incorrect", value: stats.incorrect, className: "is-incorrect" }
    ];
    chart.setAttribute(
      "aria-label",
      "Bar chart of " + stats.questionsAnswered + " total questions answered: " +
        stats.correct + " correct and " + stats.incorrect + " incorrect."
    );

    measures.forEach(function (measure) {
      const item = document.createElement("div");
      item.className = "ending-chart-item " + measure.className;
      item.setAttribute("aria-hidden", "true");

      const value = document.createElement("strong");
      value.textContent = String(measure.value);
      item.appendChild(value);

      const track = document.createElement("div");
      track.className = "ending-chart-track";
      const bar = document.createElement("span");
      bar.className = "ending-chart-bar";
      bar.style.height = measure.value / scale * 100 + "%";
      track.appendChild(bar);
      item.appendChild(track);

      const label = document.createElement("span");
      label.className = "ending-chart-label";
      label.textContent = measure.label;
      item.appendChild(label);

      chart.appendChild(item);
    });
  }

  try {
    const stats = window.PersepolisGame.finalizeGame();
    const summary = document.getElementById("ending-summary");
    document.querySelector(".game-ending .manual-kicker").textContent =
      stats.gameComplete ? "GAME COMPLETE" : "GAME ENDED";
    summary.textContent = stats.gameComplete
      ? "The game is complete! Final results are shown below."
      : "The game has ended. The score is finalized, and the final results are shown below.";
    const completedActivities = stats.scenesCompleted + stats.quizzesCompleted;
    const totalActivities = stats.scenesTotal + stats.quizzesTotal;
    const progressPercentage = Math.round(completedActivities / totalActivities * 100);
    const progressBar = document.getElementById("ending-progress-bar");
    progressBar.setAttribute("aria-valuenow", String(progressPercentage));
    progressBar.setAttribute(
      "aria-valuetext",
      progressPercentage + "% complete; " + completedActivities + " of " +
        totalActivities + " activities complete, including " +
        stats.scenesCompleted + " of " + stats.scenesTotal + " scenes and " +
        stats.quizzesCompleted + " of " + stats.quizzesTotal + " quizzes."
    );
    progressBar.querySelector(".ending-progress-fill").style.setProperty(
      "--game-progress",
      progressPercentage + "%"
    );
    setText(
      "ending-progress-detail",
      progressPercentage + "% complete - " + completedActivities + " of " +
        totalActivities + " activities (" + stats.scenesCompleted + " of " +
        stats.scenesTotal + " scenes and " + stats.quizzesCompleted + " of " +
        stats.quizzesTotal + " quizzes)"
    );
    setText("ending-score", String(stats.score));
    setText("ending-total-questions", String(stats.questionsAnswered));
    setText("ending-correct", String(stats.correct));
    setText("ending-incorrect", String(stats.incorrect));
    setText("ending-accuracy", stats.accuracy + "%");
    renderChart(stats);
  } catch (exception) {
    error.textContent = "The results could not be finalized: " + exception.message;
    error.hidden = false;
  }
}());
