(function () {
  "use strict";

  const steps = Array.from(document.querySelectorAll(".manual-step"));
  const demoStages = Array.from(document.querySelectorAll(".manual-demo-stage"));
  const progress = document.querySelector(".manual-progress");
  const stepCount = document.getElementById("manual-step-count");
  const previous = document.getElementById("manual-previous");
  const next = document.getElementById("manual-next");
  const finish = document.getElementById("manual-finish");
  let currentStep = 0;

  function showStep(index, focusHeading) {
    currentStep = index;
    steps.forEach(function (step, stepIndex) {
      const isCurrent = stepIndex === currentStep;
      step.hidden = !isCurrent;
      step.setAttribute("aria-hidden", String(!isCurrent));
      step.classList.remove("manual-step-enter");
      if (isCurrent) {
        void step.offsetWidth;
        step.classList.add("manual-step-enter");
      }
    });

    demoStages.forEach(function (stage, stageIndex) {
      const isCurrent = stageIndex === currentStep;
      stage.hidden = !isCurrent;
      stage.setAttribute("aria-hidden", String(!isCurrent));
      stage.classList.remove("manual-demo-stage-enter");
      if (isCurrent) {
        void stage.offsetWidth;
        stage.classList.add("manual-demo-stage-enter");
      }
    });

    const segments = progress.querySelectorAll("span");
    segments.forEach(function (segment, segmentIndex) {
      segment.classList.toggle("is-complete", segmentIndex < currentStep);
      segment.classList.toggle("is-current", segmentIndex === currentStep);
    });
    progress.setAttribute("aria-valuenow", String(currentStep + 1));
    stepCount.textContent = "Step " + (currentStep + 1) + " of " + steps.length;
    previous.disabled = currentStep === 0;
    next.disabled = currentStep === steps.length - 1;
    finish.hidden = currentStep !== steps.length - 1;
    if (focusHeading) {
      steps[currentStep].querySelector("h2").focus({ preventScroll: true });
    }
  }

  previous.addEventListener("click", function () {
    if (currentStep > 0) {
      showStep(currentStep - 1, true);
    }
  });

  next.addEventListener("click", function () {
    if (currentStep < steps.length - 1) {
      showStep(currentStep + 1, true);
    }
  });

  showStep(0, false);
}());
