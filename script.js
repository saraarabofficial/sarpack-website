


// همیشه هنگام ورود به سایت از ابتدای صفحه شروع کن
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

// حذف موقعیت قبلی صفحه از آدرس
if (window.location.hash) {
  history.replaceState(
    null,
    "",
    window.location.pathname + window.location.search
  );
}

// شروع از بالای صفحه
window.addEventListener("pageshow", function () {
  window.scrollTo(0, 0);
});
/* =========================================
   SARPACK WEBSITE
   COMPLETE JAVASCRIPT
========================================= */


/* =========================================
   01. GLOBAL SETTINGS
========================================= */

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;


/* =========================================
   02. THEME SWITCHER
========================================= */

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

const THEME_STORAGE_KEY = "sarpack-theme";


function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    return null;
  }
}


function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // اگر ذخیره‌سازی در مرورگر غیرفعال باشد،
    // تغییر پوسته همچنان در همان صفحه کار می‌کند.
  }
}


function applyTheme(theme) {
  const isLight = theme === "light";

  body.classList.toggle("light-theme", isLight);

  if (themeToggle) {
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "فعال کردن حالت تیره" : "فعال کردن حالت روشن"
    );

    themeToggle.setAttribute(
      "aria-pressed",
      String(isLight)
    );

    themeToggle.setAttribute(
      "title",
      isLight ? "حالت روشن" : "حالت تیره"
    );
  }
}


// تم ذخیره‌شده را هنگام باز شدن سایت اعمال می‌کنیم.
const savedTheme = getSavedTheme();

applyTheme(
  savedTheme === "light" ? "light" : "dark"
);


// تغییر تم با کلیک روی دکمه
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isCurrentlyLight =
      body.classList.contains("light-theme");

    const newTheme = isCurrentlyLight
      ? "dark"
      : "light";

    applyTheme(newTheme);
    saveTheme(newTheme);
  });
}


/* =========================================
   03. MODAL BODY LOCK
========================================= */

function updateModalBodyLock() {
  const projectIsOpen =
    document.getElementById("project-modal")
      ?.classList.contains("open");

  const messengerIsOpen =
    document.getElementById("messenger-modal")
      ?.classList.contains("open");

  document.body.classList.toggle(
    "modal-open",
    Boolean(projectIsOpen || messengerIsOpen)
  );
}


/* =========================================
   04. MOBILE MENU
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");


function closeMobileMenu() {
  if (!menuToggle || !mainNav) return;

  mainNav.classList.remove("open");
  menuToggle.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "باز کردن منو");
}


if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "بستن منو" : "باز کردن منو"
    );

  });


  mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMobileMenu);

  });


  document.addEventListener("click", event => {

    if (
      mainNav.classList.contains("open") &&
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMobileMenu();
    }

  });


  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeMobileMenu();
    }

  });

}


/* =========================================
   05. SCROLL PROGRESS + HEADER
========================================= */

const scrollProgress = document.getElementById(
  "scroll-progress"
);

const siteHeader = document.querySelector(
  ".site-header"
);


function updateScrollUI() {

  const scrollableHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const scrollPercent = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;


  if (scrollProgress) {

    scrollProgress.style.width =
      `${scrollPercent}%`;

  }


  if (siteHeader) {

    siteHeader.classList.toggle(
      "scrolled",
      window.scrollY > 40
    );

  }

}


window.addEventListener(
  "scroll",
  updateScrollUI,
  { passive: true }
);

window.addEventListener(
  "resize",
  updateScrollUI
);

updateScrollUI();


/* =========================================
   06. ACTIVE NAVIGATION
========================================= */

const pageSections = document.querySelectorAll(
  "main section[id]"
);

const navLinks = document.querySelectorAll(
  ".main-nav a"
);


if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        navLinks.forEach(link => {

          const isCurrent =
            link.getAttribute("href") ===
            `#${entry.target.id}`;

          link.classList.toggle(
            "active",
            isCurrent
          );

        });

      });

    },
    {
      rootMargin: "-30% 0px -60% 0px"
    }
  );


  pageSections.forEach(section => {

    sectionObserver.observe(section);

  });

}


/* =========================================
   07. PORTFOLIO FILTER
========================================= */

const filterButtons = document.querySelectorAll(
  ".filter-btn"
);

const portfolioItems = document.querySelectorAll(
  ".portfolio-card"
);


filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const selectedCategory = button.dataset.filter;


    filterButtons.forEach(item => {

      item.classList.remove("active");

    });


    button.classList.add("active");


    portfolioItems.forEach(project => {

      const category = project.dataset.category;

      const shouldShow =
        selectedCategory === "all" ||
        category === selectedCategory;

      project.classList.toggle(
        "hidden",
        !shouldShow
      );

    });


    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }

  });

});


/* =========================================
   08. PROJECT MODAL
========================================= */

const projectButtons = document.querySelectorAll(
  ".portfolio-open"
);

const projectModal = document.getElementById(
  "project-modal"
);

const modalOverlay = document.getElementById(
  "modal-overlay"
);

const modalClose = document.getElementById(
  "modal-close"
);

const modalImage = document.getElementById(
  "modal-image"
);

const modalTitle = document.getElementById(
  "modal-title"
);

const modalCategory = document.getElementById(
  "modal-category"
);

const modalDescription = document.getElementById(
  "modal-description"
);

const modalContact = document.getElementById(
  "modal-contact"
);


let previousFocusedElement = null;


function openProjectModal(button) {

  if (
    !projectModal ||
    !modalTitle ||
    !modalCategory ||
    !modalDescription ||
    !modalImage
  ) return;


  previousFocusedElement = document.activeElement;


  modalTitle.textContent =
    button.dataset.title || "";

  modalCategory.textContent =
    button.dataset.category || "";

  modalDescription.textContent =
    button.dataset.description || "";


  modalImage.src =
    button.dataset.image || "";

  modalImage.alt =
    button.dataset.title || "";


  projectModal.classList.add("open");

  projectModal.setAttribute(
    "aria-hidden",
    "false"
  );


  updateModalBodyLock();

  modalClose?.focus();

}


function closeProjectModal() {

  if (!projectModal) return;


  projectModal.classList.remove("open");

  projectModal.setAttribute(
    "aria-hidden",
    "true"
  );


  updateModalBodyLock();


  if (modalImage) {

    modalImage.removeAttribute("src");

  }


  previousFocusedElement?.focus();

}


projectButtons.forEach(button => {

  button.addEventListener("click", () => {

    openProjectModal(button);

  });

});


modalClose?.addEventListener(
  "click",
  closeProjectModal
);

modalOverlay?.addEventListener(
  "click",
  closeProjectModal
);

modalContact?.addEventListener(
  "click",
  closeProjectModal
);


document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    projectModal?.classList.contains("open")
  ) {
    closeProjectModal();
  }

});


/* =========================================
   09. BEFORE / AFTER IMAGE COMPARISON
========================================= */

const comparisonSlider = document.getElementById(
  "comparison-slider"
);

const comparisonRange = document.getElementById(
  "comparison-range"
);

const afterImage = document.getElementById(
  "after-image"
);

const comparisonDivider = document.getElementById(
  "comparison-divider"
);


function updateComparison(value) {

  if (
    !comparisonRange ||
    !afterImage ||
    !comparisonDivider
  ) return;


  const position = Math.min(
    100,
    Math.max(0, Number(value))
  );


  // نمایش تصویر طراحی جدید
  afterImage.style.clipPath =
    `inset(0 0 0 ${position}%)`;


  // حرکت خط جداکننده
  comparisonDivider.style.left =
    `${position}%`;


  comparisonRange.setAttribute(
    "aria-valuetext",
    `موقعیت مقایسه ${position} درصد`
  );

}


if (comparisonSlider && comparisonRange) {

  comparisonRange.addEventListener(
    "input",
    event => {

      updateComparison(event.target.value);

    }
  );


  updateComparison(comparisonRange.value);

}


/* =========================================
   10. FAQ ACCORDION
========================================= */

const faqItems = document.querySelectorAll(
  ".faq-item"
);


faqItems.forEach(item => {

  item.addEventListener("toggle", () => {

    if (!item.open) return;


    faqItems.forEach(otherItem => {

      if (otherItem !== item) {

        otherItem.open = false;

      }

    });

  });

});


/* =========================================
   11. IMAGE UPLOAD
========================================= */

const imageInput = document.getElementById(
  "product-image"
);

const previewBox = document.getElementById(
  "image-preview"
);

const previewImage = document.getElementById(
  "preview-image"
);

const fileName = document.getElementById(
  "file-name"
);

const removeImageButton = document.getElementById(
  "remove-image"
);

const uploadMessage = document.getElementById(
  "upload-message"
);


let currentImageUrl = null;


if (previewBox) {

  previewBox.hidden = true;

}


function resetImagePreview() {

  if (currentImageUrl) {

    URL.revokeObjectURL(currentImageUrl);

    currentImageUrl = null;

  }


  if (imageInput) {
    imageInput.value = "";
  }

  if (previewImage) {
    previewImage.removeAttribute("src");
  }

  if (fileName) {
    fileName.textContent = "";
  }

  if (previewBox) {
    previewBox.hidden = true;
  }

}


if (imageInput) {

  imageInput.addEventListener("change", () => {

    const file = imageInput.files[0];


    if (uploadMessage) {

      uploadMessage.textContent = "";
      uploadMessage.className = "";

    }


    if (!file) return;


    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];


    if (!allowedTypes.includes(file.type)) {

      resetImagePreview();


      if (uploadMessage) {

        uploadMessage.textContent =
          "فرمت تصویر باید JPG، PNG یا WEBP باشد.";

        uploadMessage.classList.add("error");

      }

      return;

    }


    if (file.size > 5 * 1024 * 1024) {

      resetImagePreview();


      if (uploadMessage) {

        uploadMessage.textContent =
          "حجم تصویر نباید بیشتر از ۵ مگابایت باشد.";

        uploadMessage.classList.add("error");

      }

      return;

    }


    if (currentImageUrl) {

      URL.revokeObjectURL(currentImageUrl);

    }


    currentImageUrl = URL.createObjectURL(file);


    if (previewImage) {

      previewImage.src = currentImageUrl;

    }


    if (fileName) {

      fileName.textContent = file.name;

    }


    if (previewBox) {

      previewBox.hidden = false;

    }


    if (uploadMessage) {

      uploadMessage.textContent =
        "تصویر با موفقیت انتخاب شد.";

      uploadMessage.classList.add("success");

    }

  });

}


removeImageButton?.addEventListener("click", () => {

  resetImagePreview();


  if (uploadMessage) {

    uploadMessage.textContent = "تصویر حذف شد.";

    uploadMessage.className = "";

  }

});


/* =========================================
   12. PERSIAN FORM VALIDATION
========================================= */

const orderForm = document.getElementById(
  "order-form"
);


if (orderForm) {

  const requiredFields = orderForm.querySelectorAll(
    "input[required], select[required], textarea[required]"
  );


  function getPersianErrorMessage(field) {

    if (field.validity.valueMissing) {

      if (field.tagName === "SELECT") {

        return "لطفاً یکی از گزینه‌ها را انتخاب کنید.";

      }

      return "لطفاً این قسمت را پر کنید.";

    }


    if (
      field.id === "customer-phone" &&
      field.validity.patternMismatch
    ) {

      return "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.";

    }


    return "لطفاً اطلاعات واردشده را بررسی کنید.";

  }


  requiredFields.forEach(field => {

    field.addEventListener("invalid", () => {

      field.setCustomValidity(
        getPersianErrorMessage(field)
      );

    });


    field.addEventListener("input", () => {

      field.setCustomValidity("");

    });


    field.addEventListener("change", () => {

      field.setCustomValidity("");

    });

  });

}


/* =========================================
   13. MESSENGER MODAL
========================================= */

const messengerModal = document.getElementById(
  "messenger-modal"
);

const messengerOverlay = document.getElementById(
  "messenger-overlay"
);

const messengerClose = document.getElementById(
  "messenger-modal-close"
);

const messengerCopyButton = document.getElementById(
  "messenger-copy-button"
);

const messengerCopyStatus = document.getElementById(
  "messenger-copy-status"
);

const orderMessagePreview = document.getElementById(
  "order-message-preview"
);


let currentOrderMessage = "";

let messengerPreviousFocus = null;

let orderMessageCopied = false;


function openMessengerModal(message) {

  if (!messengerModal || !orderMessagePreview) {
    return;
  }


  currentOrderMessage = message;

  orderMessageCopied = false;

  orderMessagePreview.value = message;


  if (messengerCopyStatus) {

    messengerCopyStatus.textContent =
      "ابتدا متن سفارش را کپی کنید.";

    messengerCopyStatus.className =
      "messenger-copy-status";

  }


  messengerPreviousFocus = document.activeElement;


  messengerModal.classList.add("open");

  messengerModal.setAttribute(
    "aria-hidden",
    "false"
  );


  updateModalBodyLock();

  messengerClose?.focus();

}


function closeMessengerModal() {

  if (!messengerModal) return;


  messengerModal.classList.remove("open");

  messengerModal.setAttribute(
    "aria-hidden",
    "true"
  );


  updateModalBodyLock();

  messengerPreviousFocus?.focus();

}


messengerClose?.addEventListener(
  "click",
  closeMessengerModal
);

messengerOverlay?.addEventListener(
  "click",
  closeMessengerModal
);


/* =========================================
   14. COPY ORDER MESSAGE
========================================= */

async function copyOrderMessage() {

  if (!currentOrderMessage) return false;


  try {

    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {

      await navigator.clipboard.writeText(
        currentOrderMessage
      );

    } else {

      throw new Error(
        "Clipboard API unavailable"
      );

    }


    orderMessageCopied = true;


    if (messengerCopyStatus) {

      messengerCopyStatus.textContent =
        "متن سفارش با موفقیت کپی شد. حالا پیام‌رسان را انتخاب کنید.";

      messengerCopyStatus.className =
        "messenger-copy-status success";

    }


    return true;


  } catch (error) {

    orderMessageCopied = false;


    if (orderMessagePreview) {

      orderMessagePreview.focus();

      orderMessagePreview.select();

    }


    if (messengerCopyStatus) {

      messengerCopyStatus.textContent =
        "کپی خودکار انجام نشد؛ متن انتخاب‌شده را با Ctrl+C کپی کنید.";

      messengerCopyStatus.className =
        "messenger-copy-status error";

    }


    return false;

  }

}


messengerCopyButton?.addEventListener(
  "click",
  copyOrderMessage
);


/* =========================================
   15. MESSENGER LINKS
========================================= */

document.querySelectorAll(".messenger-link").forEach(link => {

  link.addEventListener("click", () => {

    if (
      !orderMessageCopied &&
      messengerCopyStatus
    ) {

      messengerCopyStatus.textContent =
        "ابتدا متن سفارش را کپی کنید و سپس در گفت‌وگو جای‌گذاری کنید.";

      messengerCopyStatus.className =
        "messenger-copy-status error";

    }

  });

});


/* =========================================
   16. MESSENGER MODAL ACCESSIBILITY
========================================= */

document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    messengerModal?.classList.contains("open")
  ) {

    closeMessengerModal();

  }


  if (
    event.key === "Tab" &&
    messengerModal?.classList.contains("open")
  ) {

    const focusableElements =
      messengerModal.querySelectorAll(
        'button:not([disabled]), a[href], textarea:not([disabled]), input:not([disabled])'
      );


    if (!focusableElements.length) return;


    const firstElement = focusableElements[0];

    const lastElement =
      focusableElements[focusableElements.length - 1];


    if (
      event.shiftKey &&
      document.activeElement === firstElement
    ) {

      event.preventDefault();

      lastElement.focus();

    } else if (
      !event.shiftKey &&
      document.activeElement === lastElement
    ) {

      event.preventDefault();

      firstElement.focus();

    }

  }

});


/* =========================================
   17. ORDER FORM
========================================= */

if (orderForm) {

  orderForm.addEventListener("submit", event => {

    event.preventDefault();


    if (!orderForm.reportValidity()) return;


    const fullname =
      document.getElementById("customer-name")?.value.trim() || "";

    const phone =
      document.getElementById("customer-phone")?.value.trim() || "";

    const product =
      document.getElementById("product-name")?.value.trim() || "";

    const requestType =
      document.getElementById("service-type")?.value || "";

    const details =
      document.getElementById("product-description")?.value.trim() || "";


    const selectedFile = imageInput?.files[0];

    const normalizedPhone = phone.replace(/[\s-]/g, "");


    if (!/^09\d{9}$/.test(normalizedPhone)) {

      const phoneField = document.getElementById(
        "customer-phone"
      );


      if (phoneField) {

        phoneField.setCustomValidity(
          "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود."
        );

        phoneField.reportValidity();

        phoneField.focus();

      }

      return;

    }


    const message = [

      "سلام، برای همکاری با سارپک درخواست دارم.",

      "",

      "نام و نام خانوادگی: " + fullname,

      "شماره تماس: " + normalizedPhone,

      "نام محصول: " + product,

      "نوع درخواست: " + requestType,

      "توضیحات: " + details,

      "",

      selectedFile
        ? "تصویر انتخاب شده: " + selectedFile.name +
          " (تصویر را جداگانه ارسال می‌کنم.)"
        : "تصویری انتخاب نشده است."

    ].join("\n");


    openMessengerModal(message);

  });

}


/* =========================================
   18. FALLBACK REVEAL
========================================= */

const revealSelectors = [

  ".section-heading",

  ".service-card",

  ".why-card",

  ".portfolio-card",

  ".process-item",

  ".comparison-container",

  ".comparison-description",

  ".magazine-card",

  ".testimonial-empty",

  ".faq-item",

  ".order-form"

];


function initFallbackReveal() {

  if (reduceMotion) return;


  if (!("IntersectionObserver" in window)) {

    document.querySelectorAll(
      revealSelectors.join(",")
    ).forEach(element => {

      element.style.opacity = "1";

      element.style.transform = "none";

    });

    return;

  }


  revealSelectors.forEach(selector => {

    document.querySelectorAll(selector).forEach(
      (element, index) => {

        element.classList.add("reveal");

        element.style.setProperty(
          "--reveal-delay",
          `${(index % 4) * 100}ms`
        );

      }
    );

  });


  const revealObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;


        entry.target.classList.add("is-visible");

        revealObserver.unobserve(entry.target);

      });

    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -25px 0px"
    }
  );


  document.querySelectorAll(".reveal").forEach(element => {

    revealObserver.observe(element);

  });

}


/* =========================================
   19. GSAP ANIMATIONS
========================================= */

function initGSAPAnimations() {

  if (
    reduceMotion ||
    !window.gsap ||
    !window.ScrollTrigger
  ) {

    return false;

  }


  const gsap = window.gsap;

  const ScrollTrigger = window.ScrollTrigger;


  gsap.registerPlugin(ScrollTrigger);


  document.querySelectorAll(".reveal").forEach(element => {

    element.classList.remove(
      "reveal",
      "is-visible"
    );

  });


  /* HERO ANIMATION */

  const heroTimeline = gsap.timeline({

    defaults: {
      ease: "power3.out"
    }

  });


  heroTimeline

    .fromTo(
      ".hero-label",

      {
        opacity: 0,
        y: 25
      },

      {
        opacity: 1,
        y: 0,
        duration: 0.7
      }
    )

    .fromTo(
      ".hero h1",

      {
        opacity: 0,
        y: 35
      },

      {
        opacity: 1,
        y: 0,
        duration: 0.9
      },

      "-=0.4"
    )

    .fromTo(
      ".hero-text > p",

      {
        opacity: 0,
        y: 25
      },

      {
        opacity: 1,
        y: 0,
        duration: 0.7
      },

      "-=0.5"
    )

    .fromTo(
      ".hero-actions a",

      {
        opacity: 0,
        y: 20
      },

      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.6
      },

      "-=0.4"
    )

    .fromTo(
      ".hero-image",

      {
        opacity: 0,
        x: -70,
        rotate: -8,
        scale: 0.92
      },

      {
        opacity: 1,
        x: 0,
        rotate: -2,
        scale: 1,
        duration: 1.1
      },

      "-=0.8"
    );


  /* HERO GLOW */

  if (document.querySelector(".hero-glow")) {

    gsap.to(".hero-glow", {

      x: 70,

      y: 45,

      scale: 1.15,

      duration: 5,

      repeat: -1,

      yoyo: true,

      ease: "sine.inOut"

    });

  }


  /* SECTION HEADINGS */

  gsap.utils.toArray(".section-heading").forEach(heading => {

    gsap.fromTo(
      heading,

      {
        opacity: 0,
        y: 45
      },

      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",

        scrollTrigger: {
          trigger: heading,
          start: "top 88%",
          once: true
        }

      }
    );

  });


  /* ANIMATED GROUPS */

  const animatedGroups = [

    {
      selector: ".service-card",
      trigger: ".services-grid",
      y: 55
    },

    {
      selector: ".why-card",
      trigger: ".why-grid",
      y: 45
    },

    {
      selector: ".process-item",
      trigger: ".process-grid",
      y: 45
    },

    {
      selector: ".comparison-container",
      trigger: ".comparison-container",
      y: 45
    },

    {
      selector: ".magazine-card",
      trigger: ".magazine-grid",
      y: 45
    },

    {
      selector: ".faq-item",
      trigger: ".faq-list",
      y: 25
    }

  ];


  animatedGroups.forEach(group => {

    if (!document.querySelector(group.trigger)) return;

    const elements = document.querySelectorAll(
      group.selector
    );

    if (!elements.length) return;


    gsap.fromTo(
      elements,

      {
        opacity: 0,
        y: group.y
      },

      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",

        scrollTrigger: {
          trigger: group.trigger,
          start: "top 88%",
          once: true
        }

      }
    );

  });


  /* PORTFOLIO ANIMATION */

  const portfolioCards = document.querySelectorAll(
    ".portfolio-card:not(.hidden)"
  );


  if (portfolioCards.length) {

    gsap.fromTo(
      portfolioCards,

      {
        opacity: 0,
        y: 50,
        rotateX: 5
      },

      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        clearProps: "transform",

        scrollTrigger: {
          trigger: ".portfolio-grid",
          start: "top 90%",
          once: true
        }

      }
    );

  }


  /* TESTIMONIAL ANIMATION */

  if (document.querySelector(".testimonial-empty")) {

    gsap.fromTo(
      ".testimonial-empty",

      {
        opacity: 0,
        y: 45
      },

      {
        opacity: 1,
        y: 0,
        duration: 0.9,

        scrollTrigger: {
          trigger: ".testimonial-empty",
          start: "top 88%",
          once: true
        }

      }
    );

  }


  /* ORDER FORM ANIMATION */

  if (document.querySelector(".order-form")) {

    gsap.fromTo(
      ".order-form",

      {
        opacity: 0,
        y: 55,
        scale: 0.97
      },

      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out",

        scrollTrigger: {
          trigger: ".order-form",
          start: "top 88%",
          once: true
        }

      }
    );

  }


  /* HERO PARALLAX */

  if (document.querySelector(".hero-image")) {

    gsap.to(".hero-image", {

      y: 65,

      ease: "none",

      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1
      }

    });

  }


  ScrollTrigger.refresh();

  return true;

}


/* =========================================
   20. PORTFOLIO 3D TILT
========================================= */

const canHover = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;


if (!reduceMotion && canHover) {

  projectButtons.forEach(button => {

    button.addEventListener("pointermove", event => {

      const rect = button.getBoundingClientRect();


      const x = event.clientX - rect.left;

      const y = event.clientY - rect.top;


      const centerX = rect.width / 2;

      const centerY = rect.height / 2;


      const rotateY =
        ((x - centerX) / centerX) * 9;

      const rotateX =
        ((centerY - y) / centerY) * 9;


      button.style.transform =

        `perspective(700px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         translateY(-7px)
         scale(1.025)`;


      button.style.boxShadow =

        `${-rotateY * 2}px ${Math.abs(rotateX) * 2 + 15}px 35px rgba(0,0,0,.4),
         0 0 25px rgba(185,165,232,.2)`;

    });


    button.addEventListener("pointerleave", () => {

      button.style.transform = "";

      button.style.boxShadow = "";

    });

  });

}


/* =========================================
   21. START ANIMATIONS
========================================= */

const gsapAvailable =
  window.gsap && window.ScrollTrigger;


if (gsapAvailable) {

  const started = initGSAPAnimations();


  if (!started) {

    initFallbackReveal();

  }

} else {

  initFallbackReveal();

}


/* =========================================
   22. WINDOW LOAD
========================================= */

window.addEventListener("load", () => {

  if (window.ScrollTrigger) {

    window.ScrollTrigger.refresh();

  }


  document.querySelectorAll(".portfolio-card").forEach(card => {

    if (!card.classList.contains("hidden")) {

      card.style.visibility = "visible";

    }

  });

});
