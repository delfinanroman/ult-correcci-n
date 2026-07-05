/* ========================================
   APEX SIM ACADEMY — Alpine.js App Logic
   ======================================== */

function app() {
  return {
    /* ── STATE ── */
    cookieAccepted: false,
    countdown: { m: 14, s: 59 },
    activeNode: null,
    openFaq: null,
    notification: null,

    notifQueue: [
      { user: 'Carlos M.',    city: 'Madrid',      time: '2 min' },
      { user: 'Valentina R.', city: 'México DF',   time: '5 min' },
      { user: 'Diego F.',     city: 'Buenos Aires', time: '1 min' },
      { user: 'Ana K.',       city: 'Bogotá',      time: '3 min' },
      { user: 'Tomás N.',     city: 'Santiago',    time: '7 min' },
      { user: 'Lucía P.',     city: 'Miami',       time: '4 min' },
    ],
    notifIndex:   0,
    notifVisible: false,
    notifExiting: false,

    /* ── CONTENT DATA ── */
    nodes: {
      volante: {
        title:   'Biomecánica del Volante',
        content: 'Aprenderás la postura ideal de 9-3, técnica de hand-over-hand para ángulos extremos y el arte del "feeling" de subviraje/sobreviraje antes de que ocurra. En 30 días dominarás lo que un piloto tardó años en corregir.',
        stat:    'Mejora: +38% precisión en curvas',
        color:   'cyan',
      },
      pantalla: {
        title:   'Lectura de Telemetría en Tiempo Real',
        content: 'Interpretarás datos de velocidad en vértice, aceleración lateral G-force y puntos de frenada óptimos. Usaremos software de análisis profesional idéntico al de los equipos de Formula E.',
        stat:    'Reducción: -1.8s por vuelta en promedio',
        color:   'purple',
      },
      software: {
        title:   'Configuración de Setup Avanzado',
        content: 'Desde aerodinamia hasta diferencial. Aprenderás a leer la telemetría de neumáticos, ajustar suspensión para cada circuito y comunicarte técnicamente con tu ingeniero de carrera como los profesionales.',
        stat:    'ROI: Setup correcto = +0.5s por sector',
        color:   'cyan',
      },
      vuelo: {
        title:   'Instrumentación de Vuelo',
        content: 'Dominarás el panel de instrumentos completo: altímetro, velocímetro de aire, horizonte artificial y VOR. Desde VFR hasta procedimientos IFR completos en condiciones meteorológicas adversas.',
        stat:    'Nivel alcanzado: Licencia PPL en 90 días',
        color:   'purple',
      },
      tactico: {
        title:   'Tácticas y Comunicación de Escuadra',
        content: 'Protocolo NATO de radio, lectura de mapas tácticos y toma de decisiones bajo presión extrema. Entrenamientos basados en los protocolos de las fuerzas especiales reconvertidos para el simulador.',
        stat:    'Winrate en equipo: +65% primeras 2 semanas',
        color:   'cyan',
      },
    },

    faqs: [
      {
        q: '¿Cuánto tiempo necesito dedicar por semana?',
        a: 'Con 6 horas semanales (2 sesiones de 3 horas) verás resultados medibles en 14 días. Nuestro currículo fue diseñado específicamente para personas con trabajo y vida social. Si tienes más tiempo, el progreso es exponencial.',
      },
      {
        q: '¿Y si no tengo equipo de simulador en casa?',
        a: 'El 40% de nuestros alumnos empieza con un mando básico de consola. Tenemos un programa específico "From Zero" donde enseñamos primero la teoría y te guiamos para construir o conseguir el setup correcto con un presupuesto real.',
      },
      {
        q: '¿El precio es realmente accesible o hay costos ocultos?',
        a: 'El precio que ves es el precio final. Sin mensualidades ocultas, sin "módulos premium". Incluye acceso de por vida a las actualizaciones del currículo y a la comunidad privada. Una sola sesión con un coach privado cuesta más que todo el plan Elite.',
      },
      {
        q: '¿Qué pasa si soy un completo principiante y no sirvo para esto?',
        a: 'Nuestro alumno con peor historial previo ganó su primera carrera online a las 6 semanas. La aptitud no existe en simuladores: existe la metodología correcta. Si en 30 días no estás satisfecho, te devolvemos el 100% del dinero. Sin preguntas.',
      },
    ],

    /* ── LIFECYCLE ── */
    init() {
      this.startCountdown();
      this.initScrollReveal();
      setTimeout(() => this.showNextNotif(), 4000);
    },

    /* ── METHODS ── */
    startCountdown() {
      setInterval(() => {
        if (this.countdown.s > 0) {
          this.countdown.s--;
        } else if (this.countdown.m > 0) {
          this.countdown.m--;
          this.countdown.s = 59;
        } else {
          // Reset to keep the loop going
          this.countdown.m = 14;
          this.countdown.s = 59;
        }
      }, 1000);
    },

    pad(n) {
      return String(n).padStart(2, '0');
    },

    initScrollReveal() {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.1 }
      );

      // Small delay to ensure Alpine has rendered the DOM
      setTimeout(() => {
        document.querySelectorAll('.reveal, .reveal-left').forEach((el) => io.observe(el));
      }, 100);
    },

    showNextNotif() {
      const n = this.notifQueue[this.notifIndex % this.notifQueue.length];
      this.notification  = n;
      this.notifVisible  = true;
      this.notifExiting  = false;

      setTimeout(() => {
        this.notifExiting = true;
        setTimeout(() => {
          this.notifVisible = false;
          this.notifIndex++;
          // Random delay between notifications: 4–7 s
          setTimeout(() => this.showNextNotif(), 4000 + Math.random() * 3000);
        }, 400);
      }, 5000);
    },

    toggleFaq(i) {
      this.openFaq = this.openFaq === i ? null : i;
    },
  };
}
let timeLeft = 15 * 60;
const countdown = document.getElementById("countdown");

function updateCountdown(){
  if (!countdown) return;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  countdown.textContent =
    `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

  if(timeLeft > 0){
    timeLeft--;
  } else {
    countdown.textContent = "00:00";
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

document.addEventListener("DOMContentLoaded", () => {

  const simCard = document.querySelector(".sim360-card");
  const points = document.querySelectorAll(".sim-point");

  if (!simCard || !points.length) return;

  points.forEach((point) => {

    const openBtn = point.querySelector(".sim-hotspot");
    const closeBtn = point.querySelector(".sim-close");
    const popover = point.querySelector(".sim-popover");

    if (!openBtn || !closeBtn || !popover) return;

    openBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      points.forEach((p) => p.classList.remove("open"));

      point.classList.add("open");

      if (window.innerWidth <= 768) {
        simCard.classList.add("open-info");
        simCard.appendChild(popover);
        popover.classList.add("mobile-popover");
      }
    });

    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      point.classList.remove("open");

      if (window.innerWidth <= 768) {
        simCard.classList.remove("open-info");
        popover.classList.remove("mobile-popover");
      }
    });

  });

  document.addEventListener("click", () => {
    points.forEach((p) => p.classList.remove("open"));

    if (window.innerWidth <= 768 && simCard) {
      simCard.classList.remove("open-info");

      document.querySelectorAll(".sim-popover").forEach((popover) => {
        popover.classList.remove("mobile-popover");
      });
    }
  });

});

document.addEventListener("DOMContentLoaded", () => {
  const nodes = document.querySelectorAll(".course-node");
  const contents = document.querySelectorAll(".course-content");

  nodes.forEach((node) => {
    node.addEventListener("click", () => {
      const course = node.dataset.course;

      nodes.forEach((n) => n.classList.remove("active"));
      node.classList.add("active");

      contents.forEach((content) => {
        content.classList.remove("active");
      });

      document.getElementById(`curso-${course}`)?.classList.add("active");
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {

  const banner = document.querySelector(".cookie-banner");
  const accept = document.getElementById("acceptCookies");
  const basic = document.getElementById("basicCookies");

  if (!banner) return;

  if (localStorage.getItem("apex-cookies")) {
    banner.style.display = "none";
  }

  function closeBanner(type) {
    localStorage.setItem("apex-cookies", type);

    banner.style.opacity = "0";
    banner.style.transform = "translateY(30px)";

    setTimeout(() => {
      banner.style.display = "none";
    }, 300);
  }

  accept?.addEventListener("click", () => {
    closeBanner("all");
  });

  basic?.addEventListener("click", () => {
    closeBanner("basic");
  });

});
document.addEventListener("DOMContentLoaded", () => {

  const banner = document.getElementById("cookieBanner");

  if (!banner) return;

  banner.style.display = "none";

  setTimeout(() => {
    banner.style.display = "block";
  }, 5000);

});
document.addEventListener("DOMContentLoaded", () => {
  const toast = document.getElementById("liveToast");
  const title = document.getElementById("toastTitle");
  const text = document.getElementById("toastText");

  if (!toast || !title || !text) return;

  const messages = [
    ["Nuevo piloto en pista", "Martín reservó una sesión de telemetría."],
    ["Entrenamiento iniciado", "Valentina comenzó el programa Performance."],
    ["Mejora registrada", "Tomás bajó 1.2s en su última vuelta."],
    ["Nueva reserva", "Lucía agendó una práctica guiada."],
    ["Análisis completado", "Un piloto revisó su trazada con coaching APEX."]
  ];

  let index = 0;

  function showToast(){
    title.textContent = messages[index][0];
    text.textContent = messages[index][1];

    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 4200);

    index = (index + 1) % messages.length;
  }

  setTimeout(showToast, 2500);
  setInterval(showToast, 9500);
});

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 600) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({
      top:0,
      behavior:"smooth"
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const whyCards = document.querySelectorAll(".why-card");

  whyCards.forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("open");
    });
  });
});

document.addEventListener("scroll", () => {
  const section = document.querySelector(".action-section");
  const img = document.querySelector(".action-media img");

  if (!section || !img) return;

  const rect = section.getBoundingClientRect();
  const progress = Math.min(Math.max((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0), 1);

  img.style.transform = `translateY(${ -10 + progress * 18 }%)`;
});
document.addEventListener("DOMContentLoaded", () => {
  const roadmapItems = document.querySelectorAll(".roadmap-item");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.25 });

  roadmapItems.forEach((item) => observer.observe(item));
});
/* PRICING TOGGLE */
window.addEventListener("load", () => {
  const tabs = document.querySelectorAll(".pricing-tab");
  const prices = document.querySelectorAll(".price span");
  const labels = document.querySelectorAll(".price small");

  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
      e.preventDefault();

      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const billing = tab.dataset.billing;

      prices.forEach((price) => {
        price.textContent =
          billing === "mensual"
            ? price.dataset.month
            : price.dataset.session;
      });

      labels.forEach((label) => {
        label.textContent =
          billing === "mensual"
            ? "/ mes"
            : "/ sesión";
      });
    });
  });
});
/* CURSOR TECH GRID */
document.addEventListener("mousemove", (e) => {
  document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
  document.documentElement.style.setProperty("--my", `${e.clientY}px`);
});

const chatToggle = document.getElementById("chatToggle");
const chatWindow = document.getElementById("chatWindow");
const chatClose = document.getElementById("chatClose");

if(chatToggle && chatWindow){
  chatToggle.addEventListener("click", () => {
    chatWindow.classList.toggle("open");
  });
}

if(chatClose && chatWindow){
  chatClose.addEventListener("click", () => {
    chatWindow.classList.remove("open");
  });
}
document
.querySelectorAll(".chat-options button")
.forEach(btn => {

  btn.addEventListener("click", () => {

    document
      .querySelectorAll(".chat-options button")
      .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");

  });

});
document.querySelectorAll(".legal-link").forEach(btn => {
  btn.addEventListener("click", () => {
    const modal = document.getElementById(btn.dataset.modal);
    if(modal) modal.classList.add("open");
  });
});

document.querySelectorAll(".legal-close").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".legal-modal").classList.remove("open");
  });
});

document.querySelectorAll(".legal-modal").forEach(modal => {
  modal.addEventListener("click", e => {
    if(e.target === modal) modal.classList.remove("open");
  });
});
window.addEventListener("load", () => {

  const loader = document.getElementById("siteLoader");

  // Si no existe loader (como en curso-performance.html), no hacemos nada.
  if (!loader) return;

  document.body.style.overflow = "hidden";

  setTimeout(() => {

    loader.classList.add("hide");

    setTimeout(() => {
      loader.remove();
      document.body.style.overflow = "";
    }, 1000);

  }, 4000);

});
/* MOBILE MENU — SAFE */
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const mobileMenu = document.querySelector(".mobile-menu");
  const overlay = document.querySelector(".mobile-overlay");

  if (!menuBtn || !mobileMenu || !overlay) return;

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    overlay.classList.toggle("open");
  });

  overlay.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    overlay.classList.remove("open");
  });

  document.querySelectorAll(".mobile-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      overlay.classList.remove("open");
    });
  });
});

/* ACADEMY CAROUSEL */
document.addEventListener("DOMContentLoaded", () => {
  const academy = document.querySelector("#academia");
  if (!academy) return;

  const slides = academy.querySelectorAll(".academy-slide");
  const nextBtn = academy.querySelector(".academy-next");
  const prevBtn = academy.querySelector(".academy-prev");
  const dotsContainer = academy.querySelector(".academy-dots");

  if (!slides.length || !nextBtn || !prevBtn || !dotsContainer) return;

  let current = 0;

  function updateCarousel(){
    slides.forEach((slide, index) => {
      slide.classList.toggle("active", index === current);
    });
  }

  nextBtn.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  updateCarousel();
});
/* COURSE PERFORMANCE — PARALLAX */
document.addEventListener("mousemove", (e) => {
  const page = document.querySelector(".course-page");
  const track = document.querySelector(".course-hero-track");

  if (!page || !track) return;

  const x = (e.clientX / window.innerWidth - .5) * 18;
  const y = (e.clientY / window.innerHeight - .5) * 18;

  track.style.transform = `translate(${x}px, ${y}px)`;
});
/* ======================================================
   CURSO PERFORMANCE.HTML
====================================================== */

document.addEventListener("DOMContentLoaded", () => {

  const coursePage = document.querySelector(".course-page");
  if (!coursePage) return;

const rows = document.querySelectorAll(".program-row");
const fill = document.querySelector(".program-progress-fill");
const meterNumber = document.querySelector(".program-meter strong");
const meterText = document.querySelector(".program-meter small");

const labels = [
  "Diagnóstico inicial",
  "Frenada",
  "Trazada ideal",
  "Consistencia",
  "Telemetría",
  "Clasificación",
  "Ritmo de carrera",
  "Evaluación final"
];

rows.forEach((row, index) => {
  row.addEventListener("click", () => {
    const content = row.nextElementSibling;

    rows.forEach((otherRow) => {
      otherRow.classList.remove("active");
      otherRow.nextElementSibling?.classList.remove("open");
    });

    row.classList.add("active");
    content?.classList.add("open");

    const percent = Math.round(((index + 1) / rows.length) * 100);

    if(fill) fill.style.height = `${percent}%`;
    if(meterNumber) meterNumber.textContent = `${percent}%`;
    if(meterText) meterText.textContent = labels[index];
  });
});

  /* PARALLAX DE LA PISTA (dejalo) */

  const track = document.querySelector(".performance-track");

  document.addEventListener("mousemove", (e) => {

    if (!track || window.innerWidth < 900) return;

    const x = (e.clientX / window.innerWidth - .5) * 24;
    const y = (e.clientY / window.innerHeight - .5) * 24;

    track.style.transform = `translate(${x}px, ${y}px)`;

  });

});


/* SCROLL (dejalo) */

document.addEventListener("DOMContentLoaded", () => {

  if(document.body.classList.contains("course-page")){
    document.body.style.overflowY = "auto";
    document.body.style.overflowX = "hidden";
  }

});
/* DATA DASHBOARD COUNTER */
document.addEventListener("DOMContentLoaded", () => {
  const number = document.querySelector(".count-number");
  if (!number) return;

  let started = false;

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting || started) return;

    started = true;

    const target = parseFloat(number.dataset.target);
    let current = 0;

    const interval = setInterval(() => {
      current += 0.1;

      if (current >= target) {
        current = target;
        clearInterval(interval);
      }

      number.textContent = current.toFixed(1);
    }, 45);
  }, { threshold:.5 });

  observer.observe(number);
});
/* UI KIT — REVEAL */
document.addEventListener("DOMContentLoaded", () => {
  const uiPage = document.querySelector(".ui-page");
  if (!uiPage) return;

  const sections = document.querySelectorAll(".ui-section");

  sections.forEach(section => {
    section.classList.add("ui-reveal");
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.18 });

  sections.forEach(section => observer.observe(section));
});
/* UI SYSTEM — REVEAL + CURSOR LIGHT */
document.addEventListener("DOMContentLoaded", () => {
  const uiPage = document.querySelector(".ui-page");
  if (!uiPage) return;

  document.addEventListener("mousemove", (e) => {
    document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
    document.documentElement.style.setProperty("--my", `${e.clientY}px`);
  });

  const blocks = document.querySelectorAll(".ui-system-block");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if(entry.isIntersecting){
        entry.target.style.transitionDelay = `${index * 80}ms`;
        entry.target.classList.add("show");
      }
    });
  }, { threshold:.18 });

  blocks.forEach(block => observer.observe(block));
});
/* MENU MOBILE */
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".apex-nav-links");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    navLinks.classList.toggle("mobile-open");
    menuBtn.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
      menuBtn.classList.remove("active");
    });
  });
});
/* ===================================
   MOBILE MENU
=================================== */

document.addEventListener("DOMContentLoaded", () => {

  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.querySelector(".apex-nav-links");

  if (!btn || !menu) return;

  btn.addEventListener("click", (e) => {

    e.preventDefault();
    e.stopPropagation();

    menu.classList.toggle("mobile-open");
    btn.classList.toggle("active");

  });

  document.querySelectorAll(".apex-nav-links a").forEach(link => {

    link.addEventListener("click", () => {

      menu.classList.remove("mobile-open");
      btn.classList.remove("active");

    });

  });

});
/* FIX FINAL MENU MOBILE */
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.querySelector(".apex-nav-links");

  if (!btn || !menu) return;

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    menu.classList.toggle("mobile-open");
    btn.classList.toggle("active");
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".reveal-result");

  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");

      const counters = entry.target.querySelectorAll(".count-result");

      counters.forEach((counter) => {
        if (counter.dataset.done) return;

        counter.dataset.done = "true";

        const target = Number(counter.dataset.value);
        const suffix = counter.textContent.replace(/[0-9.]/g, "");
        let current = 0;
        const duration = 900;
        const start = performance.now();

        function animate(now) {
          const progress = Math.min((now - start) / duration, 1);
          current = target * progress;

          counter.textContent = `${Math.round(current)}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            counter.textContent = `${target}${suffix}`;
          }
        }

        requestAnimationFrame(animate);
      });
    });
  }, {
    threshold: 0.22
  });

  cards.forEach((card) => observer.observe(card));
});