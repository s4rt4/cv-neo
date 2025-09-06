// Toggle Dark Mode
const toggleBtn = document.getElementById("modeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleBtn.innerHTML = `<i class="fa-solid fa-sun"></i> Light Mode`;
  } else {
    toggleBtn.innerHTML = `<i class="fa-solid fa-moon"></i> Dark Mode`;
  }
});

// Animate skill bars on load
window.addEventListener("load", () => {
  document.querySelectorAll(".fill").forEach(fill => {
    const width = fill.style.width;
    fill.style.width = "0";
    setTimeout(() => {
      fill.style.width = width;
    }, 300);
  });
});

// Animasi progress bar saat masuk viewport
const progressBars = document.querySelectorAll('.progress-bar span');

function animateProgressBars() {
  progressBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0 && bar.style.width === "0px") {
      const finalWidth = bar.getAttribute("style").match(/width:\s*([0-9]+%)/)[1];
      bar.style.width = finalWidth;
    }
  });
}

window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);
