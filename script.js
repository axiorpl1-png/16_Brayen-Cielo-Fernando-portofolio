// 1. KAMUS & PENGUBAH BAHASA (ID / EN)
const translations = {
    id: {
        nav_home: "Beranda",
        nav_about: "Tentang Saya",
        nav_cv: "CV",
        nav_projects: "Proyek",
        nav_certificates: "Sertifikat",
        nav_contact: "Kontak",
        hero_welcome: "SELAMAT DATANG DI PORTOFOLIO SAYA",
        hero_greeting: "Halo, Saya",
        hero_role_prefix: "Siswa RPL",
        hero_desc: "Saya adalah seorang pelajar kelas X RPL 1 yang tertarik dengan dunia teknologi, khususnya pemrograman dan pengembangan website yang responsif serta ramah pengguna.",
        hero_btn_projects: "Lihat Proyek",
        hero_btn_cv: "Lihat CV",
        hero_btn_download_cv: "⬇ Download CV",
        about_sub: "PERKENALAN",
        about_title: "Tentang Saya",
        about_heading: "Halo! Saya Brayen Cielo Fernando",
        about_p1: "Saya merupakan siswa kelas X RPL 1 di SMK Krian 1 Sidoarjo yang sedang mendalami bidang Rekayasa Perangkat Lunak. Saya memiliki ketertarikan dalam merancang antarmuka dan membangun website menggunakan HTML, CSS, dan JavaScript.",
        about_p2: "Saya percaya bahwa konsistensi belajar, disiplin mencoba hal baru, dan kolaborasi merupakan kunci untuk berkembang di dunia teknologi.",
        skills_title: "Keahlian & Teknologi:",
        info_name_label: "Nama",
        info_school_label: "Sekolah",
        info_class_label: "Kelas",
        info_major_label: "Jurusan",
        info_major_val: "Rekayasa Perangkat Lunak",
        cv_sub: "CURRICULUM VITAE",
        cv_title: "Daftar Riwayat Hidup",
        cv_role: "Siswa Rekayasa Perangkat Lunak (X RPL 1) • SMK Krian 1 Sidoarjo",
        cv_download_btn: "⬇ Download CV (PDF)",
        cv_print_btn: "🖨️ Cetak / Simpan PDF",
        cv_edu_title: "🎓 Pendidikan",
        cv_edu1_period: "2026 – Sekarang • Jurusan Rekayasa Perangkat Lunak (X RPL 1)",
        cv_edu1_desc: "Mempelajari dasar pemrograman web (HTML, CSS, JavaScript), algoritma, dan pengembangan perangkat lunak.",
        cv_edu2_period: "Lulus • Sidoarjo, Jawa Timur",
        cv_skill_title: "💻 Keahlian Teknis",
        cv_exp_title: "🚀 Proyek & Pengalaman",
        cv_proj1_title: "Website Portofolio Lanjutan",
        cv_proj1_desc: "Membangun website portofolio responsif dengan fitur mode gelap/terang, filter proyek, validasi formulir, dan dukungan dwibahasa (ID/EN).",
        cv_proj2_title: "Landing Page & UI Responsif",
        cv_proj2_desc: "Merancang tata letak antarmuka modern yang optimal pada perangkat mobile (360px) hingga desktop (1440px).",
        cv_cert_title: "🏆 Sertifikasi & Prestasi",
        cv_ach_1: "Olahraga: Juara 1 Kejurkab Bola Voli Putra (PBVSI Kabupaten Mojokerto)",
        proj_sub: "KARYA SAYA",
        proj_title: "Proyek Saya",
        filter_all: "Semua Proyek",
        filter_web: "Web Development",
        filter_design: "UI / Desain",
        filter_other: "Proyek Sekolah",
        cat_other: "Proyek Sekolah",
        proj1_title: "Tugas Menanam Kangkung",
        proj1_desc: "Pada tugas ini, saya melakukan kegiatan menanam tanaman menggunakan pot sederhana yang terbuat dari wadah berlubang. Tanaman ditanam menggunakan media tanah dan dirawat dengan memberikan air secara rutin agar tumbuh dengan baik.",
        proj1_link: "Pelajari Manfaat →",
        proj2_title: "Landing Page Modern",
        proj2_desc: "Halaman website modern dengan tata letak bersih, tipografi rapi, dan struktur HTML semantik yang mudah dibaca.",
        proj3_title: "Web Development Portofolio",
        proj3_desc: "Mengembangkan website yang modern, responsif, dan interaktif menggunakan HTML, CSS, dan JavaScript. Berfokus pada penulisan kode yang terstruktur, tampilan yang menarik, serta pengalaman pengguna yang nyaman di berbagai perangkat.",
        proj4_title: "Responsive Website & UI",
        proj4_desc: "Perancangan tampilan website yang menyesuaikan ukuran layar dari ponsel 360px hingga layar komputer 1440px.",
        cert_sub: "PENCAPAIAN & KREDENSIAL",
        cert_title: "Sertifikat & Pencapaian",
        verify_btn: "🔗 Verifikasi Kredensial",
        cert1_title: "Juara 1 Kejurkab Voli",
        cert1_desc: "Piagam penghargaan Juara 1 Putra Kejuaraan Bola Voli antar kabupaten (PBVSI Kabupaten Mojokerto).",
        cert2_title: "Juara 1 Class Meeting",
        cert2_desc: "Sertifikat penghargaan Juara 1 lomba voli dalam kegiatan class meeting SMP Negeri 2 Krian.",
        cert3_desc: "Sertifikat kelulusan kursus pemahaman teori dan praktik dasar HTML dari Sololearn.",
        cert4_desc: "Sertifikat kelulusan kursus pemahaman teori dan praktik styling CSS dari Sololearn.",
        cert5_desc: "Sertifikat kelulusan kursus pemahaman dasar pemrograman JavaScript dari Sololearn.",
        contact_sub: "HUBUNGI SAYA",
        contact_title: "Kontak & Kolaborasi",
        form_title: "Kirim Pesan Langsung",
        form_subtitle: "Isi formulir di bawah ini untuk diskusi proyek atau pertanyaan.",
        label_name: "Nama Lengkap *",
        label_email: "Alamat Email *",
        label_message: "Pesan *",
        btn_submit: "Kirim Pesan",
        contact_heading: "Mari Terhubung!",
        contact_desc: "Terhubung dengan saya melalui profil profesional LinkedIn, repositori GitHub, atau media sosial di bawah ini.",
        card_linkedin_desc: "Profil profesional & sertifikasi",
        card_github_desc: "Lihat kode & repositori proyek",
        card_ig_desc: "Lihat foto & aktivitas terbaru",
        card_tiktok_desc: "Tonton video & aktivitas harian",
        card_email_desc: "Kirim pesan langsung via email",
        copy_label: "Atau salin alamat email saya:",
        copy_btn: "📋 Salin Email",
        copy_success: "✅ Email Tersalin!"
    },
    en: {
        nav_home: "Home",
        nav_about: "About Me",
        nav_cv: "CV",
        nav_projects: "Projects",
        nav_certificates: "Certificates",
        nav_contact: "Contact",
        hero_welcome: "WELCOME TO MY PORTFOLIO",
        hero_greeting: "Hello, I'm",
        hero_role_prefix: "Software Eng. Student at",
        hero_desc: "I am a 10th-grade Software Engineering student passionate about technology, especially programming and building responsive, user-friendly websites.",
        hero_btn_projects: "View Projects",
        hero_btn_cv: "View CV",
        hero_btn_download_cv: "⬇ Download CV",
        about_sub: "INTRODUCTION",
        about_title: "About Me",
        about_heading: "Hi! I'm Brayen Cielo Fernando",
        about_p1: "I am a 10th-grade student (X RPL 1) at SMK Krian 1 Sidoarjo majoring in Software Engineering. I enjoy designing interfaces and developing websites using HTML, CSS, and JavaScript.",
        about_p2: "I believe that consistent learning, discipline in trying new things, and collaboration are key to growing in technology.",
        skills_title: "Skills & Technologies:",
        info_name_label: "Name",
        info_school_label: "School",
        info_class_label: "Class",
        info_major_label: "Major",
        info_major_val: "Software Engineering",
        cv_sub: "CURRICULUM VITAE",
        cv_title: "Resume / CV",
        cv_role: "Software Engineering Student (X RPL 1) • SMK Krian 1 Sidoarjo",
        cv_download_btn: "⬇ Download CV (PDF)",
        cv_print_btn: "🖨️ Print / Save PDF",
        cv_edu_title: "🎓 Education",
        cv_edu1_period: "2026 – Present • Software Engineering Major (X RPL 1)",
        cv_edu1_desc: "Studying web programming fundamentals (HTML, CSS, JavaScript), algorithms, and software development.",
        cv_edu2_period: "Graduated • Sidoarjo, East Java",
        cv_skill_title: "💻 Technical Skills",
        cv_exp_title: "🚀 Projects & Experience",
        cv_proj1_title: "Advanced Portfolio Website",
        cv_proj1_desc: "Built a responsive portfolio website with dark/light mode, project filtering, form validation, and bilingual support (ID/EN).",
        cv_proj2_title: "Responsive Landing Page & UI",
        cv_proj2_desc: "Designed modern interface layouts optimized for mobile devices (360px) up to desktop monitors (1440px).",
        cv_cert_title: "🏆 Certifications & Achievements",
        cv_ach_1: "Sports: 1st Place Men's District Volleyball Championship (PBVSI Mojokerto Regency)",
        proj_sub: "MY WORK",
        proj_title: "My Projects",
        filter_all: "All Projects",
        filter_web: "Web Development",
        filter_design: "UI / Design",
        filter_other: "School Projects",
        cat_other: "School Project",
        proj1_title: "Water Spinach Planting Project",
        proj1_desc: "In this project, I grew water spinach using a simple perforated container pot. The plants were grown in soil media and watered regularly to ensure healthy growth.",
        proj1_link: "Learn Benefits →",
        proj2_title: "Modern Landing Page",
        proj2_desc: "A modern website page with a clean layout, neat typography, and readable semantic HTML structure.",
        proj3_title: "Portfolio Web Development",
        proj3_desc: "Developing modern, responsive, and interactive websites using HTML, CSS, and JavaScript. Focused on well-structured code, appealing visuals, and a comfortable user experience across all devices.",
        proj4_title: "Responsive Website & UI",
        proj4_desc: "Designing website layouts that adapt smoothly from 360px mobile screens up to 1440px desktop monitors.",
        cert_sub: "ACHIEVEMENTS & CREDENTIALS",
        cert_title: "Certificates & Achievements",
        verify_btn: "🔗 Verify Credential",
        cert1_title: "1st Place District Volleyball Championship",
        cert1_desc: "Certificate of achievement for 1st Place Men's Inter-District Volleyball Championship (PBVSI Mojokerto Regency).",
        cert2_title: "1st Place Class Meeting",
        cert2_desc: "Certificate of achievement for 1st Place volleyball competition during the SMP Negeri 2 Krian class meeting.",
        cert3_desc: "Certificate of completion for understanding basic HTML theory and practice from Sololearn.",
        cert4_desc: "Certificate of completion for understanding CSS styling theory and practice from Sololearn.",
        cert5_desc: "Certificate of completion for understanding JavaScript programming fundamentals from Sololearn.",
        contact_sub: "GET IN TOUCH",
        contact_title: "Contact & Collaboration",
        form_title: "Send a Direct Message",
        form_subtitle: "Fill out the form below for project discussions or inquiries.",
        label_name: "Full Name *",
        label_email: "Email Address *",
        label_message: "Message *",
        btn_submit: "Send Message",
        contact_heading: "Let's Connect!",
        contact_desc: "Connect with me via my professional LinkedIn profile, GitHub repositories, or social media below.",
        card_linkedin_desc: "Professional profile & certifications",
        card_github_desc: "View code & project repositories",
        card_ig_desc: "View latest photos & updates",
        card_tiktok_desc: "Watch videos & daily activities",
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

// 2. MENU MOBILE RESPONSIF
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

// 3. MODE TERANG / GELAP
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

// 4. CETAK / SIMPAN PDF CV
const printCvBtn = document.getElementById("printCvBtn");
if (printCvBtn) {
    printCvBtn.addEventListener("click", () => {
        window.print();
    });
}

// 5. FILTER KATEGORI PROYEK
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

// 6. VALIDASI FORMULIR KONTAK SISI KLIEN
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

// 7. SALIN EMAIL KE CLIPBOARD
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
