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

// PENGUBAH BAHASA (ID / EN)
const translations = {
    id: {
        nav_home: "Home",
        nav_about: "About",
        nav_projects: "Projects",
        nav_certificates: "Certificates",
        nav_contact: "Contact",
        hero_welcome: "WELCOME TO MY PORTFOLIO",
        hero_greeting: "Hallo, Saya",
        hero_desc: "Saya adalah seorang pelajar yang tertarik dengan dunia teknologi, khususnya programming dan pengembangan website.",
        hero_btn_projects: "Lihat Proyek",
        hero_btn_contact: "Hubungi Saya",
        about_sub: "INTRODUCTION",
        about_title: "Tentang Saya",
        about_heading: "Halo! Saya Brayen Cielo Fernando",
        about_p1: "Saya merupakan siswa kelas X RPL 1 yang sedang mempelajari dunia teknologi dan pemrograman. Saya memiliki ketertarikan dalam membuat website, mempelajari bahasa pemrograman, dan mengembangkan kemampuan di bidang teknologi.",
        about_p2: "Saya percaya bahwa belajar dan mencoba hal baru merupakan langkah penting untuk menjadi lebih baik.",
        info_name_label: "Nama",
        info_class_label: "Kelas",
        info_major_label: "Jurusan",
        info_major_val: "Rekayasa Perangkat Lunak",
        info_status_label: "Status",
        info_status_val: "Pelajar",
        proj_sub: "MY WORK",
        proj_title: "Proyek Saya",
        proj1_title: "Tugas Menanam Kangkung",
        proj1_desc: "Pada tugas ini, saya melakukan kegiatan menanam tanaman menggunakan pot sederhana yang terbuat dari wadah berlubang. Tanaman ditanam menggunakan media tanah dan dirawat dengan memberikan air secara rutin agar tumbuh dengan baik.",
        proj1_link: "Pelajari Manfaat →",
        proj2_title: "Landing Page",
        proj2_desc: "Halaman website modern dengan tampilan sederhana dan menarik.",
        proj3_title: "Web Development",
        proj3_desc: "Mengembangkan website yang modern, responsif, dan interaktif menggunakan HTML, CSS, dan JavaScript. Berfokus pada penulisan kode yang terstruktur, tampilan yang menarik, serta pengalaman pengguna yang nyaman di berbagai perangkat.",
        proj4_title: "Responsive Website",
        proj4_desc: "Website yang dapat digunakan melalui HP maupun komputer.",
        cert_sub: "ACHIEVEMENTS",
        cert_title: "Sertifikat Saya",
        cert1_title: "Juara 1 Kejurkab Voli",
        cert1_desc: "Piagam penghargaan Juara 1 Putra Kejuaraan Bola Voli antar kabupaten (PBVSI Kabupaten Mojokerto).",
        cert2_title: "Juara 1 Class Meeting",
        cert2_desc: "Sertifikat penghargaan Juara 1 lomba voli dalam kegiatan class meeting SMP Negeri 2 Krian.",
        cert3_desc: "Sertifikat kelulusan kursus pemahaman teori dan praktik dasar HTML dari Sololearn.",
        cert4_desc: "Sertifikat kelulusan kursus pemahaman teori dan praktik styling CSS dari Sololearn.",
        cert5_desc: "Sertifikat kelulusan kursus pemahaman dasar pemrograman JavaScript dari Sololearn.",
        contact_sub: "GET IN TOUCH",
        contact_title: "Hubungi Saya",
        contact_heading: "Mari Terhubung & Berkolaborasi!",
        contact_desc: "Tertarik berdiskusi seputar pengembangan website, proyek sekolah, atau sekadar menyapa? Pilih saluran di bawah ini yang paling nyaman buat kamu.",
        card_github_desc: "Lihat kode & repositori proyek",
        card_tiktok_desc: "Tonton video & aktivitas harian",
        card_ig_desc: "DM untuk obrolan santai",
        card_email_desc: "Kirim pesan langsung via email",
        copy_label: "Atau salin alamat email saya:",
        copy_btn: "📋 Salin Email",
        copy_success: "✅ Email Tersalin!"
    },
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_projects: "Projects",
        nav_certificates: "Certificates",
        nav_contact: "Contact",
        hero_welcome: "WELCOME TO MY PORTFOLIO",
        hero_greeting: "Hello, I'm",
        hero_desc: "I am a student passionate about technology, especially programming and web development.",
        hero_btn_projects: "View Projects",
        hero_btn_contact: "Contact Me",
        about_sub: "INTRODUCTION",
        about_title: "About Me",
        about_heading: "Hi! I'm Brayen Cielo Fernando",
        about_p1: "I am a 10th-grade Software Engineering student (X RPL 1) exploring the world of technology and programming. I have a strong interest in building websites, learning programming languages, and growing my tech skills.",
        about_p2: "I believe that continuous learning and trying new things are essential steps toward becoming better.",
        info_name_label: "Name",
        info_class_label: "Class",
        info_major_label: "Major",
        info_major_val: "Software Engineering",
        info_status_label: "Status",
        info_status_val: "Student",
        proj_sub: "MY WORK",
        proj_title: "My Projects",
        proj1_title: "Water Spinach Planting Project",
        proj1_desc: "In this project, I grew water spinach using a simple perforated container pot. The plants were grown in soil media and watered regularly to ensure healthy growth.",
        proj1_link: "Learn Benefits →",
        proj2_title: "Landing Page",
        proj2_desc: "A modern website page with a clean and attractive layout.",
        proj3_title: "Web Development",
        proj3_desc: "Developing modern, responsive, and interactive websites using HTML, CSS, and JavaScript. Focused on well-structured code, appealing visuals, and a comfortable user experience across all devices.",
        proj4_title: "Responsive Website",
        proj4_desc: "Websites that work seamlessly across both smartphones and computers.",
        cert_sub: "ACHIEVEMENTS",
        cert_title: "My Certificates",
        cert1_title: "1st Place District Volleyball Championship",
        cert1_desc: "Certificate of achievement for 1st Place Men's Inter-District Volleyball Championship (PBVSI Mojokerto Regency).",
        cert2_title: "1st Place Class Meeting",
        cert2_desc: "Certificate of achievement for 1st Place volleyball competition during the SMP Negeri 2 Krian class meeting.",
        cert3_desc: "Certificate of completion for understanding basic HTML theory and practice from Sololearn.",
        cert4_desc: "Certificate of completion for understanding CSS styling theory and practice from Sololearn.",
        cert5_desc: "Certificate of completion for understanding JavaScript programming fundamentals from Sololearn.",
        contact_sub: "GET IN TOUCH",
        contact_title: "Contact Me",
        contact_heading: "Let's Connect & Collaborate!",
        contact_desc: "Interested in discussing web development, school projects, or just saying hi? Choose the channel below that works best for you.",
        card_github_desc: "View code & project repositories",
        card_tiktok_desc: "Watch videos & daily activities",
        card_ig_desc: "Send a DM for a casual chat",
        card_email_desc: "Send a direct message via email",
        copy_label: "Or copy my email address:",
        copy_btn: "📋 Copy Email",
        copy_success: "✅ Email Copied!"
    }
};

const langToggle = document.getElementById("langToggle");
let currentLang = localStorage.getItem("portfolio-lang") || "id";

function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    if (langToggle) {
        langToggle.textContent = lang === "id" ? "🌐 EN" : "🌐 ID";
    }
}

applyLanguage(currentLang);

if (langToggle) {
    langToggle.addEventListener("click", () => {
        const nextLang = currentLang === "id" ? "en" : "id";
        applyLanguage(nextLang);
        localStorage.setItem("portfolio-lang", nextLang);
    });
}

// SALIN EMAIL KE CLIPBOARD
const copyEmailBtn = document.getElementById("copyEmailBtn");
const emailText = document.getElementById("emailText");

if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener("click", () => {
        const email = emailText.textContent.trim();
        
        navigator.clipboard.writeText(email).then(() => {
            copyEmailBtn.textContent = translations[currentLang].copy_success;
            copyEmailBtn.classList.add("copied");

            setTimeout(() => {
                copyEmailBtn.textContent = translations[currentLang].copy_btn;
                copyEmailBtn.classList.remove("copied");
            }, 2500);
        });
    });
}
