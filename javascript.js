const themeButton = document.getElementById("theme");

themeButton.addEventListener("click", function () {
    const darkMode = document.body.classList.toggle("dark");

    themeButton.textContent = darkMode ? "☀️" : "🌙";
});

document.getElementById("year").textContent =
    new Date().getFullYear();