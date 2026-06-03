const loadingScreen = document.getElementById("loadingScreen");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

function startApp() {
    const header = document.getElementById("header");
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const parallaxBg = document.getElementById("parallaxBg");

    window.addEventListener("scroll", () => {
        if (!header) return;

        if (window.scrollY > 60) {
            header.classList.add("header-scrolled");
        } else {
            header.classList.remove("header-scrolled");
        }
    });

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", () => {
            menuBtn.classList.toggle("active");
            mobileMenu.classList.toggle("active");

            document.body.style.overflow = mobileMenu.classList.contains("active")
                ? "hidden"
                : "";
        });
    }

    window.addEventListener("resize", () => {
        if (window.innerWidth >= 992 && mobileMenu && menuBtn) {
            mobileMenu.classList.remove("active");
            menuBtn.classList.remove("active");
            document.body.style.overflow = "";
        }
    });

    window.scrollToSection = function (sectionId) {
        const section = document.querySelector(sectionId);
        section?.scrollIntoView({ behavior: "smooth" });

        if (mobileMenu && menuBtn) {
            mobileMenu.classList.remove("active");
            menuBtn.classList.remove("active");
            document.body.style.overflow = "";
        }
    };

    window.scrollToTop = function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.scrollToContact = function () {
        document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    };

    window.scrollToAbout = function () {
        document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
    };

    window.addEventListener("scroll", () => {
        if (!parallaxBg) return;

        const scrollY = window.scrollY;
        parallaxBg.style.transform = `translateY(${scrollY * 0.4}px) scale(1.1)`;
    });

    function animateCounter(el, target, suffix) {
        let count = 0;
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;

        const timer = setInterval(() => {
            count += increment;

            if (count >= target) {
                el.textContent = target + suffix;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(count) + suffix;
            }
        }, duration / steps);
    }

    const counters = document.querySelectorAll(
        "#stats span[data-target], .counter[data-target]"
    );

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = +el.dataset.target;
                const suffix = el.dataset.suffix || "";

                animateCounter(el, target, suffix);
                obs.unobserve(el);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => observer.observe(counter));



    const form = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");
    const successBox = document.getElementById("successBox");

    const phoneRegex = /^0?5\d{8}$/; // Saudi mobile
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function showError(input, message) {
        let error = input.parentElement.querySelector(".error-msg");

        if (!error) {
            error = document.createElement("small");
            error.className = "error-msg text-danger d-block mt-1";
            input.parentElement.appendChild(error);
        }

        error.textContent = message;
    }

    function clearError(input) {
        const error = input.parentElement.querySelector(".error-msg");
        if (error) error.remove();
    }

    function validateForm() {
        let isValid = true;

        const name = document.getElementById("name");
        const phone = document.getElementById("phone");
        const email = document.getElementById("email");
        const service = document.getElementById("service");
        const message = document.getElementById("message");

        if (!name.value.trim()) {
            showError(name, "الاسم مطلوب");
            isValid = false;
        } else {
            clearError(name);
        }

        if (!phone.value.trim()) {
            showError(phone, "رقم الهاتف مطلوب");
            isValid = false;
        } else if (!phoneRegex.test(phone.value.trim())) {
            showError(phone, "رقم الهاتف غير صحيح");
            isValid = false;
        } else {
            clearError(phone);
        }

        if (email.value.trim() && !emailRegex.test(email.value.trim())) {
            showError(email, "البريد الإلكتروني غير صحيح");
            isValid = false;
        } else {
            clearError(email);
        }

        // SERVICE
        if (!service.value || service.value === "اختر الخدمة") {
            showError(service, "اختر الخدمة");
            isValid = false;
        } else {
            clearError(service);
        }

        // MESSAGE
        if (!message.value.trim()) {
            showError(message, "اكتب تفاصيل المشروع");
            isValid = false;
        } else {
            clearError(message);
        }

        return isValid;
    }

    form?.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!validateForm()) return;

        submitBtn.disabled = true;
        submitBtn.innerHTML = "جاري الإرسال...";

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const email = document.getElementById("email").value;
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value;

        const whatsappMessage = `
📌 طلب جديد من الموقع:
👤 الاسم: ${name}
📞 الهاتف: ${phone}
📧 الإيميل: ${email || "لا يوجد"}
🛠 الخدمة: ${service}
📝 التفاصيل: ${message}
        `;

        const whatsappURL = `https://wa.me/966566041951?text=${encodeURIComponent(whatsappMessage)}`;

        setTimeout(() => {
            window.open(whatsappURL, "_blank");

            form.classList.add("d-none");
            successBox?.classList.remove("d-none");

            setTimeout(() => {
                resetForm();
            }, 30000);

            submitBtn.disabled = false;
            submitBtn.innerHTML = "إرسال الطلب";

        }, 1200);
    });

    window.resetForm = function () {
        form?.reset();
        form?.classList.remove("d-none");
        successBox?.classList.add("d-none");

        document.querySelectorAll(".error-msg").forEach(e => e.remove());
    };

    AOS.init({
        duration: 1000,
        once: false
    });
}

if (loadingScreen && progressBar && progressText) {
    let progress = 0;

    const interval = setInterval(() => {
        progress += 2;

        progressBar.style.width = progress + "%";
        progressText.innerText = progress + "%";

        if (progress >= 100) {
            clearInterval(interval);

            setTimeout(() => {
                loadingScreen.classList.add("hidden");
                startApp();
            }, 400);
        }
    }, 30);
}