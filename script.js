// MOBILE MENU
const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// CLOSE MENU AFTER CLICK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// SCROLL ANIMATION
const sections = document.querySelectorAll(".section");

sections.forEach(section => {
    section.classList.add("reveal");
});

function revealOnScroll() {
    sections.forEach(section => {
        const windowHeight = window.innerHeight;
        const elementTop = section.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* =========================
   DARK MODE / LIGHT MODE
========================= */
const themeToggle = document.getElementById("themeToggle");

// Cek tema tersimpan atau preferensi sistem perangkat
const savedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️";
    } else {
        document.body.classList.remove("dark-mode");
        themeToggle.textContent = "🌙";
    }
}

// Terapkan tema saat halaman pertama kali dibuka
if (savedTheme) {
    applyTheme(savedTheme);
} else if (prefersDark) {
    applyTheme("dark");
} else {
    applyTheme("light");
}

// Ubah tema saat tombol diklik
themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-mode");
    const newTheme = isDark ? "light" : "dark";

    applyTheme(newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
});

/* =========================
   SALIN EMAIL KE CLIPBOARD
========================= */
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
