// MOBILE MENU
const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

if (menu && navLinks) {
    menu.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

// DARK MODE / LIGHT MODE
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
        if (themeToggle) themeToggle.textContent = "☀️";
    } else {
        document.body.classList.remove("dark-mode");
        if (themeToggle) themeToggle.textContent = "🌙";
    }
}

if (savedTheme) {
    applyTheme(savedTheme);
} else if (prefersDark) {
    applyTheme("dark");
} else {
    applyTheme("light");
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.contains("dark-mode");
        const newTheme = isDark ? "light" : "dark";

        applyTheme(newTheme);
        localStorage.setItem("portfolio-theme", newTheme);
    });
}

// SALIN EMAIL KE CLIPBOARD
const copyEmailBtn = document.getElementById("copyEmailBtn");
const emailText = document.getElementById("emailText");

if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener("click", () => {
        const email = emailText.textContent.trim();
        
        navigator.clipboard.writeText(email).then(() => {
            const originalText = copyEmailBtn.innerHTML;
            copyEmailBtn.innerHTML = "✅ Email Tersalin!";
            copyEmailBtn.classList.add("copied");

            setTimeout(() => {
                copyEmailBtn.innerHTML = originalText;
                copyEmailBtn.classList.remove("copied");
            }, 2500);
        });
    });
}
