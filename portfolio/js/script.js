document.addEventListener("DOMContentLoaded", () => {
  const mobileToggle = document.querySelector(".mobile-toggle");
  const siteNav = document.querySelector(".site-nav");
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const revealElements = document.querySelectorAll(".reveal");
  const themeToggle = document.querySelector("#theme-toggle");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const THEME_STORAGE_KEY = "portfolio-theme";

  const applyTheme = (theme) => {
    document.body.setAttribute("data-theme", theme);

    if (themeToggle) {
      const nextLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggle.setAttribute("aria-label", nextLabel);
      themeToggle.setAttribute("title", nextLabel);
    }
  };

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.body.getAttribute("data-theme") === "light" ? "light" : "dark";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      applyTheme(nextTheme);
      initializeParticles();
    });
  }

  if (mobileToggle && siteNav) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const targetElement = targetId ? document.querySelector(targetId) : null;

      if (!targetElement) {
        return;
      }

      event.preventDefault();
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });

      if (siteNav && mobileToggle) {
        siteNav.classList.remove("is-open");
        mobileToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((element) => revealObserver.observe(element));

  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const setActiveLink = () => {
    const scrollTarget = window.scrollY + window.innerHeight * 0.24;
    let currentSectionId = sections[0]?.id || "";

    sections.forEach((section) => {
      if (scrollTarget >= section.offsetTop) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentSectionId}`;
      link.classList.toggle("active", isActive);
    });
  };

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  async function initializeParticles() {
    const particlesContainer = document.querySelector("#tsparticles");

    if (!particlesContainer || prefersReducedMotion.matches || typeof tsParticles === "undefined") {
      return;
    }

    const existingContainer = tsParticles.domItem(0);

    if (existingContainer) {
      await existingContainer.destroy();
    }

    await tsParticles.load({
      id: "tsparticles",
      options: {
        fullScreen: {
          enable: true,
          zIndex: 0
        },
        background: {
          color: {
            value: "transparent"
          }
        },
        fpsLimit: 60,
        detectRetina: true,
        particles: {
          number: {
            value: window.innerWidth < 768 ? 40 : 70,
            density: {
              enable: true,
              area: 1100
            }
          },
          color: {
            value: "#f480b6"
          },
          links: {
            enable: true,
            color: "#f7a3c8",
            distance: 120,
            opacity: 0.18,
            width: 1
          },
          move: {
            enable: true,
            speed: 0.55,
            direction: "none",
            random: false,
            straight: false,
            outModes: {
              default: "out"
            }
          },
          opacity: {
            value: {
              min: 0.18,
              max: 0.42
            },
            animation: {
              enable: true,
              speed: 0.8,
              minimumValue: 0.12,
              sync: false
            }
          },
          size: {
            value: {
              min: 1,
              max: 3.2
            }
          },
          shadow: {
            enable: true,
            color: "#f28bbd",
            blur: 10
          }
        },
        interactivity: {
          detectsOn: "window",
          events: {
            onHover: {
              enable: true,
              mode: "repulse"
            },
            resize: true
          },
          modes: {
            repulse: {
              distance: 90,
              duration: 0.45,
              speed: 0.9
            }
          }
        },
        pauseOnBlur: true,
        pauseOnOutsideViewport: false
      }
    });
  }

  initializeParticles();
});
