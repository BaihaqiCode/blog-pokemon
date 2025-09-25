document.addEventListener("DOMContentLoaded", function () {
  const evolutionButtons = document.querySelectorAll(".evolution-btn");

  evolutionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.target;

      const targetDiv = document.getElementById(targetId);

      targetDiv.classList.toggle("show");

      if (targetDiv.classList.contains("show")) {
        button.textContent = "Sembunyikan Evolusi";
      } else {
        button.textContent = "Lihat Evolusi";
      }
    });
  });
});
