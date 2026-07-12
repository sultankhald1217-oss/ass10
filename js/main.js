document.addEventListener("DOMContentLoaded", function () {
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".nav-link");
  var header = document.getElementById("header");

  function updateActiveNav() {
    var scrollY = window.scrollY;
    var headerH = header ? header.offsetHeight : 80;
    var offset = headerH + 50;
    var current = "";

    sections.forEach(function (sec) {
      if (scrollY >= sec.offsetTop - offset) {
        current = sec.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  var themeToggleBtns = document.querySelectorAll(
    "#theme-toggle-button, #theme-toggle-mobile"
  );

  // Apply saved theme on load
  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
  }

  function toggleTheme() {
    var html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  }

  themeToggleBtns.forEach(function (btn) {
    btn.addEventListener("click", toggleTheme);
  });

  var mobileMenuBtn = document.getElementById("mobileMenuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  var mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", function () {
      mobileMenu.classList.toggle("open");
    });

    mobileNavLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
      });
    });
  }

  var filterBtns = document.querySelectorAll(".filter-btn");
  var portfolioItems = document.querySelectorAll(".portfolio-item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      // Update active button
      filterBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      var filter = btn.getAttribute("data-filter");

      portfolioItems.forEach(function (item) {
        var cat = item.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  var carouselTrack = document.getElementById("testimonialsCarousel");
  var dots = document.querySelectorAll(".c-dot");
  var nextBtn = document.getElementById("nextTestimonial");
  var prevBtn = document.getElementById("prevTestimonial");

  if (carouselTrack) {
    var slides = carouselTrack.querySelectorAll(".testi-slide");
    var totalSlides = slides.length;
    var curIdx = 0;
    var autoTimer = null;

    function perView() {
      if (window.innerWidth >= 992) return 3;
      if (window.innerWidth >= 576) return 2;
      return 1;
    }

    function totalPages() {
      return Math.ceil(totalSlides / perView());
    }

    function moveCarousel() {
      var pages = totalPages();

      if (curIdx >= pages) curIdx = pages - 1;
      if (curIdx < 0) curIdx = 0;

      var shift = -(curIdx * 100);
      carouselTrack.style.transform = "translateX(" + shift + "%)";

      dots.forEach(function (dot, i) {
        dot.classList.toggle("active", i === curIdx);
      });
    }

    function goNext() {
      var pages = totalPages();
      curIdx = (curIdx + 1) % pages;
      moveCarousel();
    }

    function goPrev() {
      var pages = totalPages();
      curIdx = (curIdx - 1 + pages) % pages;
      moveCarousel();
    }

    function startAuto() {
      stopAuto();
      autoTimer = setInterval(goNext, 4000);
    }

    function stopAuto() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = null;
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goNext();
        startAuto();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goPrev();
        startAuto();
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        curIdx = i;
        moveCarousel();
        startAuto();
      });
    });

    var carouselOverflow = carouselTrack.closest(".carousel-overflow");
    if (carouselOverflow) {
      carouselOverflow.addEventListener("mouseenter", stopAuto);
      carouselOverflow.addEventListener("mouseleave", startAuto);
    }

    var touchStartX = 0;
    carouselTrack.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.touches[0].clientX;
        stopAuto();
      },
      { passive: true }
    );

    carouselTrack.addEventListener(
      "touchend",
      function (e) {
        var diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) goNext();
          else goPrev();
        }
        startAuto();
      },
      { passive: true }
    );

    var resizeTimeout;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(function () {
        moveCarousel();
      }, 150);
    });

    moveCarousel();
    startAuto();
  }

  var settingsToggle = document.getElementById("settings-toggle");
  var settingsSidebar = document.getElementById("settings-sidebar");
  var closeSettingsBtn = document.getElementById("close-settings");
  var resetSettingsBtn = document.getElementById("reset-settings");

  function closeSidebar() {
    if (settingsSidebar) settingsSidebar.classList.remove("open");
  }

  if (settingsToggle) {
    settingsToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      settingsSidebar.classList.toggle("open");
    });
  }

  if (closeSettingsBtn) {
    closeSettingsBtn.addEventListener("click", closeSidebar);
  }

  document.addEventListener("click", function (e) {
    if (
      settingsSidebar &&
      settingsSidebar.classList.contains("open") &&
      !settingsSidebar.contains(e.target) &&
      settingsToggle &&
      !settingsToggle.contains(e.target)
    ) {
      closeSidebar();
    }
  });

  var fontBtns = document.querySelectorAll(".font-opt-btn");
  var fontClasses = ["font-alexandria", "font-tajawal", "font-cairo"];

  function applyFont(name) {
    fontClasses.forEach(function (cls) {
      document.documentElement.classList.remove(cls);
    });
    document.documentElement.classList.add("font-" + name);

    fontBtns.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-font") === name);
    });

    localStorage.setItem("selectedFont", name);
  }

  fontBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFont(btn.getAttribute("data-font"));
    });
  });

  applyFont(localStorage.getItem("selectedFont") || "cairo");

  var colorSwatches = document.querySelectorAll(".color-swatch");

  function applyColors(primary, secondary) {
    document.documentElement.style.setProperty("--clr-primary", primary);
    document.documentElement.style.setProperty("--clr-secondary", secondary);

    colorSwatches.forEach(function (sw) {
      var isActive =
        sw.getAttribute("data-primary") === primary &&
        sw.getAttribute("data-secondary") === secondary;
      sw.classList.toggle("active", isActive);
    });

    localStorage.setItem("colorPrimary", primary);
    localStorage.setItem("colorSecondary", secondary);
  }

  colorSwatches.forEach(function (sw) {
    sw.addEventListener("click", function () {
      applyColors(
        sw.getAttribute("data-primary"),
        sw.getAttribute("data-secondary")
      );
    });
  });

  var savedPrimary = localStorage.getItem("colorPrimary");
  var savedSecondary = localStorage.getItem("colorSecondary");
  if (savedPrimary && savedSecondary) {
    applyColors(savedPrimary, savedSecondary);
  }

  if (resetSettingsBtn) {
    resetSettingsBtn.addEventListener("click", function () {
      applyFont("cairo");
      applyColors("#6366f1", "#8b5cf6");
      localStorage.removeItem("colorPrimary");
      localStorage.removeItem("colorSecondary");
      localStorage.removeItem("selectedFont");
    });
  }

  var scrollTopBtn = document.getElementById("scrollToTop");

  if (scrollTopBtn) {
    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY > 400) {
          scrollTopBtn.classList.add("visible");
        } else {
          scrollTopBtn.classList.remove("visible");
        }
      },
      { passive: true }
    );

    scrollTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var skillBars = document.querySelectorAll(".skill-bar-fill");

  skillBars.forEach(function (bar) {
    bar.style.width = "0%";
  });

  var skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var bar = entry.target;
          var targetWidth = bar.getAttribute("data-width") || "0%";
          bar.style.width = targetWidth;
          skillObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.2 }
  );

  skillBars.forEach(function (bar) {
    skillObserver.observe(bar);
  });

  var revealSelectors = [
    ".skill-card",
    ".project-card",
    ".tl-card",
    ".cert-card",
    ".contact-card",
    ".stat-big",
    ".about-story",
    ".terminal-card",
    ".services-card",
    ".quick-stats",
    ".social-links",
    ".info-tags",
    ".hero-text",
    ".hero-img-col",
    ".section-header",
  ].join(", ");

  var revealEls = document.querySelectorAll(revealSelectors);

  revealEls.forEach(function (el) {
    el.classList.add("reveal");
  });

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
  });

  var selectTriggers = document.querySelectorAll(".custom-select-trigger");

  selectTriggers.forEach(function (trigger) {
    var wrapper = trigger.closest(".custom-select-wrap");
    if (!wrapper) return;
    var dropdown = wrapper.querySelector(".cs-dropdown");
    if (!dropdown) return;

    trigger.addEventListener("click", function (e) {
      e.stopPropagation();

      document.querySelectorAll(".cs-dropdown.open").forEach(function (d) {
        if (d !== dropdown) {
          d.classList.remove("open");
          var t = d.previousElementSibling;
          if (t) t.classList.remove("open");
        }
      });

      dropdown.classList.toggle("open");
      trigger.classList.toggle("open");
    });

    dropdown.querySelectorAll("li").forEach(function (opt) {
      opt.addEventListener("click", function (e) {
        e.stopPropagation();
        var val = opt.getAttribute("data-value");
        var text = trigger.querySelector(".cs-text");
        if (text) {
          text.textContent = val;
          text.style.color = "";
        }

        var hiddenInput = wrapper.querySelector("input[type='hidden']");
        if (hiddenInput) {
          hiddenInput.value = val;
        }

        trigger.classList.remove("open");
        dropdown.classList.remove("open");
      });
    });
  });

  document.addEventListener("click", function () {
    document.querySelectorAll(".cs-dropdown.open").forEach(function (d) {
      d.classList.remove("open");
      var t = d.previousElementSibling;
      if (t) t.classList.remove("open");
    });
  });

  var contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var nameInput = document.getElementById("contact-name");
      var emailInput = document.getElementById("contact-email");
      var messageInput = document.getElementById("contact-message");

      var nameVal = nameInput ? nameInput.value.trim() : "";
      var emailVal = emailInput ? emailInput.value.trim() : "";
      var messageVal = messageInput ? messageInput.value.trim() : "";

      var primaryColor =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--clr-primary")
          .trim() || "#6366f1";

      if (!nameVal || !emailVal || !messageVal) {
        if (window.Swal) {
          Swal.fire({
            icon: "warning",
            title: "تنبيه",
            text: "من فضلك أكمل الحقول المطلوبة",
            confirmButtonColor: primaryColor,
            confirmButtonText: "حسناً",
          });
        } else {
          alert("من فضلك أكمل الحقول المطلوبة");
        }
        return;
      }

      if (window.Swal) {
        Swal.fire({
          icon: "success",
          title: "تم الإرسال! 🎉",
          text: "شكراً لك، سيتم الرد عليك في أقرب وقت.",
          confirmButtonColor: primaryColor,
          confirmButtonText: "حسناً",
        });
      } else {
        alert("تم الإرسال بنجاح!");
      }

      contactForm.reset();

      contactForm
        .querySelectorAll("input[type='hidden']")
        .forEach(function (hi) {
          hi.value = "";
        });

      document.querySelectorAll(".cs-text").forEach(function (span) {
        var trig = span.closest(".custom-select-trigger");
        if (!trig) return;
        var dname = trig.getAttribute("data-name");
        if (dname === "project-type") span.textContent = "اختر نوع المشروع";
        if (dname === "budget") span.textContent = "اختر الميزانية";
      });
    });
  }
});
