// 1. MENU MOBILE RESPONSIF
const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

if (menu && navLinks) {
    menu.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menu.setAttribute("aria-expanded", isOpen);
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menu.setAttribute("aria-expanded", "false");
        });
    });
}

// 2. MODE TERANG / GELAP (TERSIMPAN DI LOCALSTORAGE)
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

applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.contains("dark-mode");
        const newTheme = isDark ? "light" : "dark";
        applyTheme(newTheme);
        localStorage.setItem("portfolio-theme", newTheme);
    });
}

// 3. FILTER KATEGORI PROYEK (INTERAKSI JAVASCRIPT)
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.getAttribute("data-filter");
        projectCards.forEach(card => {
            if (category === "all" || card.getAttribute("data-category") === category) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

// 4. VALIDASI FORMULIR KONTAK SISI KLIEN (KOMPONEN WAJIB)
const contactForm = document.getElementById("contactForm");
const senderName = document.getElementById("senderName");
const senderEmail = document.getElementById("senderEmail");
const senderMessage = document.getElementById("senderMessage");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const formFeedback = document.getElementById("formFeedback");

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        // Reset pesan error
        [senderName, senderEmail, senderMessage].forEach(el => el.classList.remove("invalid"));
        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formFeedback.className = "form-feedback";
        formFeedback.textContent = "";

        if (senderName.value.trim().length < 3) {
            senderName.classList.add("invalid");
            nameError.textContent = currentLang === "id" ? "Nama wajib diisi minimal 3 karakter." : "Name must be at least 3 characters.";
            isValid = false;
        }

        if (!isValidEmail(senderEmail.value.trim())) {
            senderEmail.classList.add("invalid");
            emailError.textContent = currentLang === "id" ? "Masukkan format email yang valid." : "Please enter a valid email address.";
            isValid = false;
        }

        if (senderMessage.value.trim().length < 10) {
            senderMessage.classList.add("invalid");
            messageError.textContent = currentLang === "id" ? "Pesan wajib diisi minimal 10 karakter." : "Message must be at least 10 characters.";
            isValid = false;
        }

        if (isValid) {
            formFeedback.classList.add("success");
            formFeedback.textContent = currentLang === "id"
                ? `Terima kasih ${senderName.value.trim()}! Pesan kamu telah tervalidasi dan siap dikirim.`
                : `Thank you ${senderName.value.trim()}! Your message has been validated and is ready to send.`;
            contactForm.reset();
        }
    });
}

// 5. PENGUBAH BAHASA (INDONESIA / INGGRIS)
const translations = {
    id: {
        nav_home: "Beranda",
        nav_about: "Tentang Saya",
        nav_projects: "Proyek",
        nav_certificates: "Sertifikat",
        nav_contact: "Kontak",
        hero_welcome: "SELAMAT DATANG DI PORTOFOLIO SAYA",
        hero_greeting: "Halo, Saya",
        hero_role_prefix: "Siswa RPL",
        hero_desc: "Saya adalah seorang pelajar kelas X RPL 1 yang tertarik dengan dunia teknologi, khususnya pemrograman dan pengembangan website yang responsif serta ramah pengguna.",
        hero_btn_projects: "Lihat Proyek",
        hero_btn_contact: "Hub
