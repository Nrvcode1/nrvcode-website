/* =========================================
   NRV CODE — MAIN JAVASCRIPT
   ========================================= */

const translations = {
    fa: {
        navHome: "خانه",
        navServices: "خدمات",
        navProcess: "مراحل همکاری",
        navPortfolio: "نمونه‌کارها",
        navAbout: "درباره ما",
        navAcademy: "آکادمی",
        navFounder: "بنیان‌گذار",
        navContact: "ارتباط",

        heroEyebrow: "استودیو طراحی و توسعه وب NRV Code",
        heroTitle: 'ایده‌هایت را به <span class="gradient-text">تجربه‌ای دیجیتال</span> تبدیل کن.',
        heroDescription: "ما در NRV Code روی طراحی و توسعه وب‌سایت‌هایی تمرکز می‌کنیم که زیبا، کاربردی، سریع و متناسب با هویت هر کسب‌وکار باشند.",
        heroButton1: "شروع یک پروژه",
        heroButton2: "آشنایی با خدمات",
        visualCaption: "از ایده تا اجرای وب",

        servicesEyebrow: "NRV WEB / WHAT WE DO",
        servicesTitle: 'خدمات طراحی و توسعه <span class="gradient-text">وب</span>',
        servicesDescription: "تمرکز اصلی NRV Code طراحی تجربه‌های وب مدرن و متناسب با نیاز هر پروژه است.",
        serviceOneTitle: "طراحی وب‌سایت",
        serviceOneText: "طراحی رابط کاربری مدرن، منظم و هماهنگ با هویت بصری برند.",
        serviceTwoTitle: "توسعه فرانت‌اند",
        serviceTwoText: "پیاده‌سازی صفحات وب با ساختار استاندارد، تعامل مناسب و کدنویسی تمیز.",
        serviceThreeTitle: "طراحی واکنش‌گرا",
        serviceThreeText: "نمایش صحیح و تجربه کاربری مناسب در موبایل، تبلت و دسکتاپ.",
        serviceFourTitle: "بهینه‌سازی وب",
        serviceFourText: "توجه به سرعت، ساختار صفحات، دسترس‌پذیری و اصول پایه سئو.",
        servicesNote: "جزئیات و محدوده هر خدمت پس از بررسی نیازهای پروژه مشخص می‌شود.",

        processEyebrow: "A CLEAR WORKFLOW",
        processTitle: 'مسیر تبدیل ایده به <span class="gradient-text">وب‌سایت</span>',
        processDescription: "هر پروژه با شناخت نیازها شروع می‌شود و با بررسی و تحویل ادامه پیدا می‌کند.",
        processOneTitle: "شناخت و بررسی",
        processOneText: "هدف، مخاطب و نیازهای اصلی پروژه را مشخص می‌کنیم.",
        processTwoTitle: "طراحی ساختار و ظاهر",
        processTwoText: "چیدمان صفحات و مسیر تجربه کاربر را طراحی می‌کنیم.",
        processThreeTitle: "پیاده‌سازی",
        processThreeText: "طرح تأییدشده را به صفحات وب قابل استفاده تبدیل می‌کنیم.",
        processFourTitle: "آزمایش و تحویل",
        processFourText: "نمایش صفحات و عملکرد بخش‌های مختلف را بررسی می‌کنیم.",

        portfolioEyebrow: "SELECTED WORK",
        portfolioTitle: 'نمونه‌کارهای <span class="gradient-text">NRV Code</span>',
        portfolioDescription: "پروژه‌هایی که واقعاً ساخته شده‌اند، به‌مرور در این بخش معرفی خواهند شد.",
        portfolioLabel: "پروژه شخصی / وب‌سایت برند",
        portfolioProjectTitle: "وب‌سایت NRV Code",
        portfolioProjectText: "وب‌سایت رسمی NRV Code؛ بستری برای معرفی برند، خدمات طراحی وب و محتوای آموزشی.",
        portfolioLink: "مشاهده وب‌سایت ↗",
        portfolioFootnote: "سایر نمونه‌کارها پس از آماده‌شدن و دریافت اجازه انتشار، به این بخش اضافه می‌شوند.",

        aboutEyebrow: "WHO WE ARE",
        aboutTitle: 'درباره <span class="gradient-text">NRV Code</span>',
        aboutText: "NRV Code یک برند مستقل در مسیر طراحی و توسعه وب است. هدف ما ساخت وب‌سایت‌هایی با ظاهر حرفه‌ای، ساختار روشن و تجربه کاربری مناسب است.",
        aboutTextTwo: "در کنار فعالیت اصلی، NRV Academy نیز برای انتشار آموزش‌ها و مطالب کاربردی فناوری در نظر گرفته شده است.",
        aboutButton: "ثبت درخواست پروژه",

        academyTitle: 'یادگیری در کنار <span class="gradient-text">ساختن</span>',
        academyText: "NRV Academy بخش آموزشی NRV Code است؛ فضایی برای آموزش مفاهیم برنامه‌نویسی، طراحی وب و ابزارهای کامپیوتری. مطالب این بخش به‌مرور منتشر می‌شوند.",
        academyStatus: "بخش آموزشی در حال آماده‌سازی",

        founderEyebrow: "BEHIND NRV CODE",
        founderTitle: "بنیان‌گذار",
        founderName: "علی‌اصغر نصیروند",
        founderRole: "بنیان‌گذار NRV Code",
        founderText: "علاقه‌مند به طراحی وب، برنامه‌نویسی و ساخت تجربه‌های دیجیتال؛ در مسیر یادگیری و توسعه NRV Code.",

        requestEyebrow: "START YOUR PROJECT",
        requestTitle: 'درخواست طراحی <span class="gradient-text">وب‌سایت</span>',
        requestDescription: "کمی درباره وب‌سایتی که در ذهن داری توضیح بده تا بهتر با نیازهای پروژه آشنا شویم.",
        formNameLabel: "نام و نام خانوادگی",
        formNamePlaceholder: "نام شما",
        formContactLabel: "راه ارتباطی",
        formContactPlaceholder: "ایمیل، شماره تماس یا شناسه تلگرام",
        formTypeLabel: "چه نوع وب‌سایتی نیاز دارید؟",
        formTypeDefault: "نوع وب‌سایت را انتخاب کنید",
        formTypeBusiness: "وب‌سایت شرکتی یا کسب‌وکار",
        formTypePersonal: "وب‌سایت شخصی یا نمونه‌کار",
        formTypeShop: "فروشگاه اینترنتی",
        formTypeEducation: "وب‌سایت آموزشی",
        formTypeLanding: "صفحه فرود (Landing Page)",
        formTypeOther: "سایر موارد",
        formDetailsLabel: "توضیحات پروژه",
        formDetailsPlaceholder: "چه امکانات یا بخش‌هایی برای وب‌سایت نیاز دارید؟",
        formNotice: "فرم درخواست آماده شده است؛ ارسال آنلاین پس از راه‌اندازی بخش دریافت پیام فعال می‌شود.",
        formSubmit: "ارسال درخواست (به‌زودی)",

        contactEyebrow: "LET'S BUILD SOMETHING",
        contactTitle: 'درباره پروژه‌ات <span class="gradient-text">گفت‌وگو کنیم</span>',
        contactDescription: "برای پرسش، پیشنهاد همکاری یا دنبال‌کردن فعالیت‌های NRV Code از راه‌های زیر استفاده کن.",
        emailTitle: "ایمیل",
        emailAction: "ارسال ایمیل ↗",
        telegramTitle: "کانال تلگرام",
        telegramText: "مطالب و اطلاعیه‌های NRV Code را دنبال کن.",
        telegramAction: "مشاهده کانال ↗",
        baleTitle: "کانال بله",
        baleText: "برای دنبال‌کردن مطالب و اطلاعیه‌ها.",
        baleAction: "مشاهده کانال ↗",
        githubText: "مشاهده مخزن‌ها و فعالیت‌های کدنویسی.",
        githubAction: "مشاهده گیت‌هاب ↗",

        footerText: "© تمامی حقوق برای NRV Code محفوظ است."
    },

    en: {
        navHome: "Home",
        navServices: "Services",
        navProcess: "Our Process",
        navPortfolio: "Portfolio",
        navAbout: "About",
        navAcademy: "Academy",
        navFounder: "Founder",
        navContact: "Contact",

        heroEyebrow: "NRV Code Web Design & Development Studio",
        heroTitle: 'Turn your ideas into a <span class="gradient-text">digital experience.</span>',
        heroDescription: "At NRV Code, we focus on designing and developing websites that are beautiful, useful, fast, and aligned with each brand's identity.",
        heroButton1: "Start a Project",
        heroButton2: "Explore Services",
        visualCaption: "From idea to the web",

        servicesEyebrow: "NRV WEB / WHAT WE DO",
        servicesTitle: '<span class="gradient-text">Web</span> Design & Development',
        servicesDescription: "NRV Code focuses on creating modern web experiences tailored to each project's needs.",
        serviceOneTitle: "Website Design",
        serviceOneText: "Modern, organized user interfaces aligned with your brand identity.",
        serviceTwoTitle: "Front-end Development",
        serviceTwoText: "Building web pages with clean code, standard structure, and useful interactions.",
        serviceThreeTitle: "Responsive Design",
        serviceThreeText: "A consistent user experience across mobile, tablet, and desktop devices.",
        serviceFourTitle: "Web Optimization",
        serviceFourText: "Attention to speed, page structure, accessibility, and SEO fundamentals.",
        servicesNote: "The scope and details of each service are defined after reviewing project requirements.",

        processEyebrow: "A CLEAR WORKFLOW",
        processTitle: 'From an idea to a <span class="gradient-text">website</span>',
        processDescription: "Every project starts by understanding its needs and continues through review and delivery.",
        processOneTitle: "Discovery & Research",
        processOneText: "We identify the project's goals, audience, and core requirements.",
        processTwoTitle: "Structure & Visual Design",
        processTwoText: "We plan the page layouts and the user experience.",
        processThreeTitle: "Development",
        processThreeText: "We turn the approved design into functional web pages.",
        processFourTitle: "Testing & Delivery",
        processFourText: "We review page display and the functionality of key elements.",

        portfolioEyebrow: "SELECTED WORK",
        portfolioTitle: '<span class="gradient-text">NRV Code</span> Portfolio',
        portfolioDescription: "Real projects will be introduced here as they are completed and ready to be shared.",
        portfolioLabel: "Personal Project / Brand Website",
        portfolioProjectTitle: "NRV Code Website",
        portfolioProjectText: "The official NRV Code website — a place to introduce the brand, web design services, and educational content.",
        portfolioLink: "Visit Website ↗",
        portfolioFootnote: "More projects will be added when they are ready and approved for publication.",

        aboutEyebrow: "WHO WE ARE",
        aboutTitle: 'About <span class="gradient-text">NRV Code</span>',
        aboutText: "NRV Code is an independent brand focused on web design and development. Our goal is to build websites with a professional look, clear structure, and useful user experience.",
        aboutTextTwo: "Alongside our main activity, NRV Academy is planned as a space for technology tutorials and practical learning resources.",
        aboutButton: "Request a Project",

        academyTitle: 'Learn while you <span class="gradient-text">build</span>',
        academyText: "NRV Academy is the educational section of NRV Code, covering programming concepts, web design, and computer tools. Content will be published gradually.",
        academyStatus: "Educational section in preparation",

        founderEyebrow: "BEHIND NRV CODE",
        founderTitle: "Founder",
        founderName: "Ali Asghar Nasirvand",
        founderRole: "Founder of NRV Code",
        founderText: "Interested in web design, programming, and building digital experiences; currently learning and developing NRV Code.",

        requestEyebrow: "START YOUR PROJECT",
        requestTitle: 'Request a <span class="gradient-text">Website</span>',
        requestDescription: "Tell us a little about the website you have in mind so we can better understand your project.",
        formNameLabel: "Full name",
        formNamePlaceholder: "Your name",
        formContactLabel: "Contact information",
        formContactPlaceholder: "Email, phone number, or Telegram username",
        formTypeLabel: "What type of website do you need?",
        formTypeDefault: "Choose a website type",
        formTypeBusiness: "Business or company website",
        formTypePersonal: "Personal website or portfolio",
        formTypeShop: "Online store",
        formTypeEducation: "Educational website",
        formTypeLanding: "Landing page",
        formTypeOther: "Other",
        formDetailsLabel: "Project details",
        formDetailsPlaceholder: "What features or sections would you like on your website?",
        formNotice: "The request form is ready. Online submission will be enabled after the message-receiving system is set up.",
        formSubmit: "Submit Request (Coming Soon)",

        contactEyebrow: "LET'S BUILD SOMETHING",
        contactTitle: 'Let’s talk about <span class="gradient-text">your project</span>',
        contactDescription: "Use the following channels for questions, collaboration inquiries, or updates from NRV Code.",
        emailTitle: "Email",
        emailAction: "Send Email ↗",
        telegramTitle: "Telegram Channel",
        telegramText: "Follow NRV Code updates and announcements.",
        telegramAction: "Visit Channel ↗",
        baleTitle: "Bale Channel",
        baleText: "Follow posts and announcements.",
        baleAction: "Visit Channel ↗",
        githubText: "Explore repositories and coding activity.",
        githubAction: "Visit GitHub ↗",

        footerText: "© All rights reserved to NRV Code."
    }
};

/* LANGUAGE SWITCH */

function setLanguage(language) {
    const selectedLanguage = translations[language] ? language : "fa";
    const content = translations[selectedLanguage];

    document.documentElement.lang = selectedLanguage;
    document.documentElement.dir = selectedLanguage === "fa" ? "rtl" : "ltr";

    document.title = selectedLanguage === "fa"
        ? "NRV Code | طراحی و توسعه وب"
        : "NRV Code | Web Design & Development";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;

        if (Object.prototype.hasOwnProperty.call(content, key)) {
            element.innerHTML = content[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const key = element.dataset.i18nPlaceholder;

        if (Object.prototype.hasOwnProperty.call(content, key)) {
            element.placeholder = content[key];
        }
    });

    document.querySelectorAll(".lang-btn").forEach((button) => {
        const isActive = button.dataset.lang === selectedLanguage;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    updateFooterYear();

    try {
        localStorage.setItem("nrv-language", selectedLanguage);
    } catch (error) {
        // The page remains usable if localStorage is unavailable.
    }
}

function updateFooterYear() {
    const footerText = document.querySelector(".footer p");

    if (!footerText) return;

    const year = new Date().getFullYear();
    const language = document.documentElement.lang;

    footerText.textContent = language === "en"
        ? `© ${year} All rights reserved to NRV Code.`
        : `© ${year} تمامی حقوق برای NRV Code محفوظ است.`;
}

document.querySelectorAll(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => {
        setLanguage(button.dataset.lang);
    });
});

/* REVEAL ANIMATION */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px 40px 0px"
    });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
}

/* ACTIVE NAVIGATION */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const activeId = entry.target.id;

            navLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${activeId}`;
                link.classList.toggle("active", isActive);
            });
        });
    }, {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0
    });

    sections.forEach((section) => {
        sectionObserver.observe(section);
    });
}

/* BACK TO TOP */

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    let scrollTicking = false;

    window.addEventListener("scroll", () => {
        if (scrollTicking) return;

        scrollTicking = true;

        window.requestAnimationFrame(() => {
            backToTop.classList.toggle("visible", window.scrollY > 450);
            scrollTicking = false;
        });
    }, { passive: true });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* PROJECT FORM — FRONT-END PREPARATION ONLY */

const projectForm = document.getElementById("projectForm");

if (projectForm) {
    projectForm.addEventListener("submit", (event) => {
        event.preventDefault();

        // The form is intentionally not connected to a server yet.
        // Do not show a false success message or claim that a request was sent.
    });
}

/* LOAD SAVED LANGUAGE */

let savedLanguage = "fa";

try {
    savedLanguage = localStorage.getItem("nrv-language") || "fa";
} catch (error) {
    savedLanguage = "fa";
}

setLanguage(savedLanguage);