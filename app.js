/* ==========================================================================
   Kore Brands · K&CO. (korebrand.co)
   Live PT / EN / ES Engine, Crisp Full-Bleed Hero, Mobile Scroll-Focus
   Projects, Truly Wide Linear Project Sheet & Single-Field Step Pop-Up
   ========================================================================== */

const HERO_REEL = [
  './assets/wide-jardins.jpg',
  './assets/wide-brand-craft.jpg',
  './assets/casa-atlantica.jpg',
  './assets/wide-monolito.jpg',
  './assets/hotel-sombra.jpg'
];

const I18N = {
  pt: {
    htmlLang: 'pt-BR',
    ctaStart: 'Iniciar projeto',
    statementLead: 'Transformamos arquitetura, estratégia e presença digital em marcas que elevam o valor real do produto',
    statementMuted: 'e atravessam o tempo.',
    closingHeadline: 'Vamos construir o próximo lançamento?',
    closingCities: 'São Paulo · Balneário Camboriú · Rio de Janeiro · Trancoso · Global',
    footerOrigin: 'São Paulo · Brasil',
    nextProject: 'Próximo projeto',
    viewProject: 'Ver projeto',
    step1Q: 'O que vamos criar juntos?',
    step2Q: 'Qual o seu nome?',
    step3Q: 'Qual seu telefone?',
    step4Q: 'Qual o seu e-mail?',
    step5Q: 'Fale sobre o projeto',
    step6Q: 'Recebido.',
    step6Thanks: 'Obrigado',
    step6After: 'Nossa equipe retorna em breve.',
    btnContinue: 'Continuar',
    btnSend: 'Enviar',
    btnClose: 'Fechar',
    phName: 'Seu nome',
    phPhone: '(11) 99999-9999',
    phEmail: 'nome@empresa.com.br',
    phProject: 'Lançamento, marca ou objetivo',
    refPrefix: 'Referência',
    toastSent: 'Enviado.',
    acc: {
      Branding: {
        desc: 'Construímos o universo simbólico e visual do produto — do naming ao book impresso e à sinalização do stand — para que o valor seja percebido desde o primeiro olhar.',
        tags: ['Naming & Manifesto', 'Identidade Visual', 'Book Editorial', 'Direção de 3D & Filme', 'Stand & Sinalização'],
        cta: 'Iniciar com Branding'
      },
      Strategy: {
        desc: 'Transformamos vocação do terreno, leitura de mercado e perfil do comprador em posicionamento preciso — definindo narrativa, diferenciação e arquitetura de lançamento.',
        tags: ['Posicionamento de Produto', 'Pesquisa & Audiência', 'Arquitetura de Marca', 'Go-to-Market'],
        cta: 'Iniciar com Strategy'
      },
      Performance: {
        desc: 'Direção criativa orientada à demanda qualificada: campanhas de pré-lançamento, criativos editoriais e funis comerciais pensados para sustentar liquidez sem perder sofisticação.',
        tags: ['Campanha de Lançamento', 'Mídia Paga', 'Criativos & Motion', 'Funil Comercial'],
        cta: 'Iniciar com Performance'
      },
      Development: {
        desc: 'Experiências digitais rápidas e sob medida: landing pages de lançamento, apresentadores interativos para stand e sites institucionais com acabamento editorial.',
        tags: ['UI/UX Editorial', 'Landing Pages', 'App de Stand / Tablet', 'Integrações & CRM'],
        cta: 'Iniciar com Development'
      }
    }
  },
  en: {
    htmlLang: 'en',
    ctaStart: 'Start a project',
    statementLead: 'We shape architecture, strategy, and digital craft into brands that elevate real product value',
    statementMuted: 'and stand the test of time.',
    closingHeadline: 'Ready to shape your next launch?',
    closingCities: 'São Paulo · Balneário Camboriú · Rio de Janeiro · Trancoso · Global',
    footerOrigin: 'São Paulo · Brazil',
    nextProject: 'Next project',
    viewProject: 'View project',
    step1Q: 'What are we building together?',
    step2Q: 'What is your name?',
    step3Q: 'What is your phone number?',
    step4Q: 'What is your email?',
    step5Q: 'Tell us about the project',
    step6Q: 'Received.',
    step6Thanks: 'Thank you',
    step6After: 'Our direction team will reach out shortly.',
    btnContinue: 'Continue',
    btnSend: 'Send',
    btnClose: 'Close',
    phName: 'Your name',
    phPhone: '+1 (555) 000-0000',
    phEmail: 'name@company.com',
    phProject: 'Launch, brand, or key objective',
    refPrefix: 'Reference',
    toastSent: 'Sent.',
    acc: {
      Branding: {
        desc: 'We craft the visual and narrative universe of each development — from naming to collectible print books and sales gallery signage — so value is felt at first glance.',
        tags: ['Naming & Manifesto', 'Visual Identity', 'Editorial Book', '3D & Film Direction', 'Gallery Signage'],
        cta: 'Start with Branding'
      },
      Strategy: {
        desc: 'We turn site potential, market intelligence, and buyer psychology into sharp positioning — defining narrative, differentiation, and launch architecture.',
        tags: ['Product Positioning', 'Audience Research', 'Brand Architecture', 'Go-to-Market'],
        cta: 'Start with Strategy'
      },
      Performance: {
        desc: 'Creative direction engineered for qualified demand: pre-launch campaigns, editorial ad systems, and acquisition funnels built to accelerate sales without diluting equity.',
        tags: ['Launch Campaigns', 'Paid Media', 'Motion & Creative', 'Sales Funnel'],
        cta: 'Start with Performance'
      },
      Development: {
        desc: 'Fast, bespoke digital experiences: high-converting launch landing pages, interactive tablet presenters for sales galleries, and editorial websites.',
        tags: ['Editorial UI/UX', 'Launch Pages', 'Gallery Tablet Apps', 'CRM Integrations'],
        cta: 'Start with Development'
      }
    }
  },
  es: {
    htmlLang: 'es',
    ctaStart: 'Iniciar proyecto',
    statementLead: 'Transformamos arquitectura, estrategia y presencia digital en marcas que elevan el valor real del producto',
    statementMuted: 'y trascienden el tiempo.',
    closingHeadline: '¿Construimos el próximo lanzamiento?',
    closingCities: 'São Paulo · Balneário Camboriú · Rio de Janeiro · Trancoso · Global',
    footerOrigin: 'São Paulo · Brasil',
    nextProject: 'Siguiente proyecto',
    viewProject: 'Ver proyecto',
    step1Q: '¿Qué vamos a crear juntos?',
    step2Q: '¿Cuál es tu nombre?',
    step3Q: '¿Cuál es tu teléfono?',
    step4Q: '¿Cuál es tu correo?',
    step5Q: 'Cuéntanos sobre el proyecto',
    step6Q: 'Recibido.',
    step6Thanks: 'Gracias',
    step6After: 'Nuestro equipo responderá muy pronto.',
    btnContinue: 'Continuar',
    btnSend: 'Enviar',
    btnClose: 'Cerrar',
    phName: 'Tu nombre',
    phPhone: '+55 (11) 99999-9999',
    phEmail: 'nombre@empresa.com',
    phProject: 'Lanzamiento, marca u objetivo',
    refPrefix: 'Referencia',
    toastSent: 'Enviado.',
    acc: {
      Branding: {
        desc: 'Construimos el universo simbólico y visual del producto — desde el naming hasta el libro impreso y la señalización del showroom — para que el valor se perciba al primer instante.',
        tags: ['Naming & Manifiesto', 'Identidad Visual', 'Libro Editorial', 'Dirección 3D & Film', 'Showroom & Señalética'],
        cta: 'Iniciar con Branding'
      },
      Strategy: {
        desc: 'Convertimos la vocación del terreno, la lectura del mercado y el perfil del comprador en posicionamiento preciso, definiendo narrativa y arquitectura de lanzamiento.',
        tags: ['Posicionamiento', 'Investigación & Audiencia', 'Arquitectura de Marca', 'Go-to-Market'],
        cta: 'Iniciar con Strategy'
      },
      Performance: {
        desc: 'Dirección creativa orientada a demanda calificada: campañas de prelanzamiento, creatividades editoriales y embudos comerciales diseñados para impulsar liquidez.',
        tags: ['Campaña de Lanzamiento', 'Medios Pagos', 'Creatividad & Motion', 'Embudo Comercial'],
        cta: 'Iniciar con Performance'
      },
      Development: {
        desc: 'Experiencias digitales ágiles y a medida: landing pages de lanzamiento, presentadores interactivos para showroom y sitios institucionales con acabado editorial.',
        tags: ['UI/UX Editorial', 'Landing Pages', 'App de Showroom', 'Integraciones & CRM'],
        cta: 'Iniciar con Development'
      }
    }
  }
};

/*
 * Para ativar vídeo em qualquer projeto ao passar o mouse, preencha `video`
 * com o caminho do arquivo .mp4 — inicia no hover e pausa ao sair.
 */
const PROJECTS = [
  {
    id: 'residencia-jardins',
    title: 'Residência Jardins',
    location: 'São Paulo',
    video: null,
    frames: [
      './assets/wide-jardins.jpg',
      './assets/wide-brand-craft.jpg',
      './assets/casa-atlantica.jpg'
    ],
    galleryRows: [
      { type: 'full', images: ['./assets/wide-brand-craft.jpg'] },
      { type: 'pair', images: ['./assets/residencia-jardins.jpg', './assets/book-editorial.jpg'] }
    ],
    i18n: {
      pt: {
        category: 'Branding · Strategy',
        summary: 'Torre boutique nos Jardins. Naming, identidade visual, book em linho grafite e direção de atmosfera concebidos para elevar a percepção de valor desde o primeiro olhar.'
      },
      en: {
        category: 'Branding · Strategy',
        summary: 'Boutique residential tower in Jardins, São Paulo. Naming, visual identity, charcoal linen print book, and twilight art direction built to elevate perceived value at first glance.'
      },
      es: {
        category: 'Branding · Strategy',
        summary: 'Torre boutique en Jardins, São Paulo. Naming, identidad visual, libro en lino grafito y dirección de atmósfera concebidos para elevar el valor percibido desde el primer vistazo.'
      }
    }
  },
  {
    id: 'casa-atlantica',
    title: 'Casa Atlântica',
    location: 'Balneário Camboriú',
    video: null,
    frames: [
      './assets/casa-atlantica.jpg',
      './assets/mirante-digital.jpg',
      './assets/wide-jardins.jpg'
    ],
    galleryRows: [
      { type: 'full', images: ['./assets/hotel-sombra.jpg'] },
      { type: 'pair', images: ['./assets/mirante-digital.jpg', './assets/sinalizacao-pedra.jpg'] }
    ],
    i18n: {
      pt: {
        category: 'Strategy · Development',
        summary: 'Lançamento frente-mar com narrativa editorial contida, experiência web interativa em tela cheia e campanha de pré-lançamento orientada à demanda qualificada.'
      },
      en: {
        category: 'Strategy · Development',
        summary: 'Oceanfront development featuring a restrained editorial narrative, full-screen interactive web experience, and a pre-launch campaign engineered for high-net-worth demand.'
      },
      es: {
        category: 'Strategy · Development',
        summary: 'Lanzamiento frente al mar con narrativa editorial sobria, experiencia web interactiva en pantalla completa y campaña de prelanzamiento orientada a demanda calificada.'
      }
    }
  },
  {
    id: 'galeria-monolito',
    title: 'Galeria Monólito',
    location: 'São Paulo',
    video: null,
    frames: [
      './assets/wide-monolito.jpg',
      './assets/wide-brand-craft.jpg',
      './assets/book-editorial.jpg'
    ],
    galleryRows: [
      { type: 'full', images: ['./assets/wide-brand-craft.jpg'] },
      { type: 'pair', images: ['./assets/monolito-stand.jpg', './assets/sinalizacao-pedra.jpg'] }
    ],
    i18n: {
      pt: {
        category: 'Branding · Experiência',
        summary: 'Stand concebido como galeria arquitetônica escura, unindo maquete iluminada, sinalização em basalto e book colecionável em uma experiência coesa.'
      },
      en: {
        category: 'Branding · Spatial Experience',
        summary: 'Sales gallery conceived as a monolithic dark architectural exhibition, uniting an illuminated scale model, basalt signage, and a collectible book into one cohesive experience.'
      },
      es: {
        category: 'Branding · Experiencia',
        summary: 'Showroom concebido como galería arquitectónica oscura, uniendo maqueta iluminada, señalética en basalto y libro coleccionable en una experiencia cohesiva.'
      }
    }
  },
  {
    id: 'casa-sombra',
    title: 'Casa Sombra',
    location: 'Trancoso',
    video: null,
    frames: [
      './assets/hotel-sombra.jpg',
      './assets/reserva-araucaria.jpg',
      './assets/mirante-digital.jpg'
    ],
    galleryRows: [
      { type: 'full', images: ['./assets/casa-atlantica.jpg'] },
      { type: 'pair', images: ['./assets/reserva-araucaria.jpg', './assets/mirante-digital.jpg'] }
    ],
    i18n: {
      pt: {
        category: 'Branding · Development',
        summary: 'Identidade de hospitalidade e ecossistema digital de reservas diretas para hotel boutique e residências de temporada integradas à paisagem.'
      },
      en: {
        category: 'Branding · Development',
        summary: 'Hospitality identity and direct-booking digital ecosystem for a boutique coastal hotel and private residences seamlessly integrated into the landscape.'
      },
      es: {
        category: 'Branding · Development',
        summary: 'Identidad de hospitalidad y ecosistema digital de reservas directas para hotel boutique y residencias privadas integradas al paisaje.'
      }
    }
  },
  {
    id: 'reserva-araucaria',
    title: 'Reserva Araucária',
    location: 'Campos do Jordão',
    video: null,
    frames: [
      './assets/reserva-araucaria.jpg',
      './assets/wide-brand-craft.jpg',
      './assets/book-editorial.jpg'
    ],
    galleryRows: [
      { type: 'full', images: ['./assets/wide-brand-craft.jpg'] },
      { type: 'pair', images: ['./assets/reserva-araucaria.jpg', './assets/book-editorial.jpg'] }
    ],
    i18n: {
      pt: {
        category: 'Branding · Strategy',
        summary: 'Condomínio boutique de casas assinadas em meio à mata preservada. Posicionamento silencioso, naming e materialidade inspirados em concreto, pedra e cedro.'
      },
      en: {
        category: 'Branding · Strategy',
        summary: 'Private enclave of architect-designed residences set in preserved pine forest. Quiet positioning, naming, and material system inspired by raw concrete and cedar.'
      },
      es: {
        category: 'Branding · Strategy',
        summary: 'Condominio boutique de residencias de autor en medio del bosque preservado. Posicionamiento sobrio, naming y materialidad inspirados en hormigón y cedro.'
      }
    }
  },
  {
    id: 'mirante-leblon',
    title: 'Mirante Leblon',
    location: 'Rio de Janeiro',
    video: null,
    frames: [
      './assets/mirante-digital.jpg',
      './assets/sinalizacao-pedra.jpg',
      './assets/casa-atlantica.jpg'
    ],
    galleryRows: [
      { type: 'full', images: ['./assets/casa-atlantica.jpg'] },
      { type: 'pair', images: ['./assets/mirante-digital.jpg', './assets/sinalizacao-pedra.jpg'] }
    ],
    i18n: {
      pt: {
        category: 'Performance · Development',
        summary: 'Experiência digital interativa e apresentador em tablet para a mesa comercial de um lançamento de altíssimo padrão na Zona Sul carioca.'
      },
      en: {
        category: 'Performance · Development',
        summary: 'Interactive digital flagship and bespoke tablet sales presenter crafted for an ultra-prime residential launch in Rio de Janeiro.'
      },
      es: {
        category: 'Performance · Development',
        summary: 'Experiencia digital interactiva y presentador en tablet para el equipo comercial de un lanzamiento de altísimo estándar en Río de Janeiro.'
      }
    }
  }
];

let currentLang = 'pt';

/* ==========================================================================
   Toast Feedback
   ========================================================================== */
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
}

/* ==========================================================================
   1. Crisp Full-Bleed Hero Video-Slide
   ========================================================================== */
const heroSlidesEl = document.getElementById('heroSlides');
let heroIndex = 0;

function initHeroReel() {
  HERO_REEL.forEach((src, i) => {
    const slide = document.createElement('div');
    slide.className = `hero-slide${i === 0 ? ' is-active' : ''}`;
    slide.innerHTML = `<img src="${src}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="eager"'} />`;
    heroSlidesEl.appendChild(slide);
  });

  const rotatorWords = document.querySelectorAll('#heroRotator .hero-rotator-word');
  let wordIdx = 0;

  setInterval(() => {
    heroIndex = (heroIndex + 1) % HERO_REEL.length;
    const slides = heroSlidesEl.querySelectorAll('.hero-slide');
    slides.forEach((s, i) => s.classList.toggle('is-active', i === heroIndex));

    if (rotatorWords.length > 1) {
      const prevIdx = wordIdx;
      wordIdx = (wordIdx + 1) % rotatorWords.length;
      rotatorWords.forEach((w, i) => {
        w.classList.remove('is-active', 'is-exit');
        if (i === prevIdx) w.classList.add('is-exit');
        if (i === wordIdx) w.classList.add('is-active');
      });
    }
  }, 2400);
}

/* ==========================================================================
   2. Centered Statement Word Reveal (Re-runs Cleanly on Language Switch)
   ========================================================================== */
const statementSection = document.getElementById('statementSection');
const statementHeadline = document.getElementById('statementHeadline');
let statementVisible = false;

function renderStatement() {
  const dict = I18N[currentLang];
  statementHeadline.innerHTML = `${dict.statementLead} <span class="muted-span">${dict.statementMuted}</span>`;

  let wordIndex = 0;
  function wrapTextNodes(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement('span');
          span.className = 'reveal-word';
          span.style.transitionDelay = `${Math.min(wordIndex * 24, 480)}ms`;
          span.textContent = part;
          wordIndex += 1;
          frag.appendChild(span);
        }
      });
      node.parentNode.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(wrapTextNodes);
    }
  }

  wrapTextNodes(statementHeadline);
  if (statementVisible) {
    statementSection.classList.remove('is-visible');
    requestAnimationFrame(() => statementSection.classList.add('is-visible'));
  }
}

const statementObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        statementVisible = true;
        entry.target.classList.add('is-visible');
        statementObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);
statementObserver.observe(statementSection);

/* ==========================================================================
   3. Accordion List (All Start Closed)
   ========================================================================== */
document.querySelectorAll('#accordionList .acc-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.acc-item');
    const willOpen = !item.classList.contains('is-open');

    document.querySelectorAll('#accordionList .acc-item.is-open').forEach((openItem) => {
      openItem.classList.remove('is-open');
      openItem.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
    });

    if (willOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ==========================================================================
   4. Full-Bleed Projects (Desktop Hover Swap + Mobile Scroll-Focus Reveal)
   ========================================================================== */
const wideProjectsStack = document.getElementById('wideProjectsStack');
const projectCursorPill = document.getElementById('projectCursorPill');
let mobileFocusObserver = null;
const projectControllers = [];

function clearProjectTimers() {
  projectControllers.forEach((ctrl) => ctrl.stop());
  projectControllers.length = 0;
  if (mobileFocusObserver) {
    mobileFocusObserver.disconnect();
    mobileFocusObserver = null;
  }
}

function renderWideProjects() {
  clearProjectTimers();
  wideProjectsStack.innerHTML = '';

  const isTouchOnly = window.matchMedia('(hover: none)').matches;

  PROJECTS.forEach((project, idx) => {
    const localized = project.i18n[currentLang];
    const card = document.createElement('article');
    card.className = `mosaic-card mosaic-card--${(idx % 6) + 1}`;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', project.title);

    const framesHtml = project.frames
      .map(
        (src, fIdx) =>
          `<img class="wide-project__frame${fIdx === 0 ? ' is-active' : ''}" src="${src}" alt="${project.title}" loading="eager" />`
      )
      .join('');

    const videoHtml = project.video
      ? `<video class="wide-project__video" src="${project.video}" muted loop playsinline preload="metadata"></video>`
      : '';

    card.innerHTML = `
      <div class="wide-project__frames">
        ${framesHtml}
        ${videoHtml}
      </div>
      <div class="wide-project__scrim"></div>
      <div class="wide-project__bottom">
        <div>
          <h2 class="wide-project__title">${project.title}</h2>
          <div class="wide-project__meta">${project.location} · ${localized.category}</div>
        </div>
      </div>
    `;

    const frameEls = card.querySelectorAll('.wide-project__frame');
    const videoEl = card.querySelector('.wide-project__video');
    let activeFrame = 0;
    let swapTimer = null;

    function setFrame(fIdx) {
      activeFrame = fIdx % project.frames.length;
      frameEls.forEach((el, i) => el.classList.toggle('is-active', i === activeFrame));
    }

    function startPreview(immediate = true) {
      if (videoEl) {
        card.classList.add('is-playing-video');
        videoEl.play().catch(() => {});
        return;
      }
      if (immediate) setFrame((activeFrame + 1) % project.frames.length);
      clearInterval(swapTimer);
      swapTimer = setInterval(() => {
        setFrame((activeFrame + 1) % project.frames.length);
      }, 1250);
    }

    function stopPreview() {
      clearInterval(swapTimer);
      swapTimer = null;
      if (videoEl) {
        card.classList.remove('is-playing-video');
        videoEl.pause();
        videoEl.currentTime = 0;
        return;
      }
      setFrame(0);
    }

    projectControllers.push({ card, start: startPreview, stop: stopPreview });

    if (!isTouchOnly) {
      card.addEventListener('mouseenter', () => {
        startPreview(true);
        if (projectCursorPill) projectCursorPill.classList.add('is-visible');
      });
      card.addEventListener('mousemove', (e) => {
        if (!projectCursorPill) return;
        projectCursorPill.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY + 16}px, 0) scale(1)`;
      });
      card.addEventListener('mouseleave', () => {
        stopPreview();
        if (projectCursorPill) projectCursorPill.classList.remove('is-visible');
      });
    }

    card.addEventListener('click', () => openProjectSheet(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectSheet(idx);
      }
    });

    wideProjectsStack.appendChild(card);
  });

  // On touch/mobile: keep photos clean, revealing title & gentle slide ONLY on the project centered in viewport
  if (isTouchOnly) {
    mobileFocusObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const ctrl = projectControllers.find((c) => c.card === entry.target);
          if (!ctrl) return;
          if (entry.isIntersecting) {
            ctrl.card.classList.add('is-in-focus');
            ctrl.start(false);
          } else {
            ctrl.card.classList.remove('is-in-focus');
            ctrl.stop();
          }
        });
      },
      { rootMargin: '-28% 0px -28% 0px', threshold: 0.25 }
    );

    projectControllers.forEach((ctrl) => mobileFocusObserver.observe(ctrl.card));
  }
}

/* ==========================================================================
   5. Single-CTA Sync (Header CTA <-> Floating Glass CTA <-> Closing Section)
   ========================================================================== */
const floatingGlassCta = document.getElementById('floatingGlassCta');
const headerCtaBtn = document.getElementById('headerCtaBtn');
const closingSection = document.getElementById('closingSection');

function updateCtaVisibility() {
  const heroHeight = document.getElementById('heroReel').offsetHeight;
  const pastHero = window.scrollY > heroHeight * 0.68;
  document.body.classList.toggle('is-past-hero', pastHero);

  if (document.body.classList.contains('modal-open')) {
    floatingGlassCta.classList.remove('is-visible');
    headerCtaBtn.classList.add('is-hidden');
    return;
  }
  const closingTop = closingSection.getBoundingClientRect().top;
  const atClosing = closingTop < window.innerHeight - 100;

  headerCtaBtn.classList.toggle('is-hidden', pastHero);
  floatingGlassCta.classList.toggle('is-visible', pastHero && !atClosing);
}

// White / Dark Theme Toggle (Polestar × Work&Co White Edition <-> Darkroom)
const themeToggleBtn = document.getElementById('themeToggleBtn');
function applyTheme(theme) {
  const safeTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', safeTheme);
  try { localStorage.setItem('kore_theme', safeTheme); } catch (_) {}
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'light' ? 'dark' : 'light');
  });
}

try {
  const savedTheme = localStorage.getItem('kore_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') applyTheme(savedTheme);
} catch (_) {}

window.addEventListener('scroll', updateCtaVisibility, { passive: true });

/* ==========================================================================
   6. Modals & Truly Wide Linear Project Sheet
   ========================================================================== */
const wizardModal = document.getElementById('wizardModal');
const projectModal = document.getElementById('projectModal');
const projectSheet = document.getElementById('projectSheet');

function closeAllModals() {
  [wizardModal, projectModal].forEach((m) => {
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
  });
  document.body.classList.remove('modal-open');
  updateCtaVisibility();
}

function openModal(el) {
  closeAllModals();
  if (projectCursorPill) projectCursorPill.classList.remove('is-visible');
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  updateCtaVisibility();
}

[wizardModal, projectModal].forEach((m) => {
  m.addEventListener('click', (e) => {
    if (e.target === m) closeAllModals();
  });
});

document.querySelectorAll('[data-close-modals]').forEach((btn) => {
  btn.addEventListener('click', closeAllModals);
});

let activeProjectIndex = 0;

function renderProjectSheet(index) {
  activeProjectIndex = ((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[activeProjectIndex];
  const localized = p.i18n[currentLang];

  document.getElementById('psHeroImg').src = p.frames[0];
  document.getElementById('psHeroImg').alt = p.title;
  document.getElementById('psTitle').textContent = p.title;
  document.getElementById('psSub').textContent = `${p.location} · ${localized.category}`;
  document.getElementById('psText').textContent = localized.summary;

  document.getElementById('psGallery').innerHTML = p.galleryRows
    .map((row) => {
      if (row.type === 'pair') {
        return `
          <div class="project-sheet__row-pair">
            ${row.images.map((src) => `<img src="${src}" alt="${p.title}" loading="eager" />`).join('')}
          </div>
        `;
      }
      return `
        <div class="project-sheet__row-full">
          <img src="${row.images[0]}" alt="${p.title}" loading="eager" />
        </div>
      `;
    })
    .join('');

  projectSheet.scrollTop = 0;
}

function openProjectSheet(index) {
  renderProjectSheet(index);
  openModal(projectModal);
}

document.getElementById('psCloseBtn').addEventListener('click', closeAllModals);
document.getElementById('psNextBtn').addEventListener('click', () => {
  renderProjectSheet(activeProjectIndex + 1);
});
document.getElementById('psStartBtn').addEventListener('click', () => {
  const p = PROJECTS[activeProjectIndex];
  openAppPopup({ refProject: p ? p.title : null });
});

/* ==========================================================================
   7. Minimalist Step-by-Step Pop-Up (Top Progress Line + 1 Field + Big CTA)
   ========================================================================== */
const selectedDiscs = new Set(['Branding']);
let currentStep = 1;
const TOTAL_INPUT_STEPS = 5;

const stepProgressFill = document.getElementById('stepProgressFill');
const stepBackBtn = document.getElementById('stepBackBtn');
const stepPrimaryCta = document.getElementById('stepPrimaryCta');
const stepForm = document.getElementById('stepForm');

function syncAppPills() {
  document.querySelectorAll('#appPills .app-pill').forEach((pill) => {
    pill.classList.toggle('is-selected', selectedDiscs.has(pill.dataset.disc));
  });
}

function renderStep(step) {
  currentStep = step;
  const dict = I18N[currentLang];
  const pct = Math.min((currentStep / TOTAL_INPUT_STEPS) * 100, 100);
  stepProgressFill.style.width = `${pct}%`;

  document.querySelectorAll('#stepForm .step-stage').forEach((stage) => {
    stage.classList.toggle('is-active', Number(stage.dataset.step) === currentStep);
  });

  stepBackBtn.classList.toggle('is-hidden', currentStep <= 1 || currentStep > TOTAL_INPUT_STEPS);

  if (currentStep < TOTAL_INPUT_STEPS) {
    stepPrimaryCta.textContent = dict.btnContinue;
  } else if (currentStep === TOTAL_INPUT_STEPS) {
    stepPrimaryCta.textContent = dict.btnSend;
  } else {
    stepPrimaryCta.textContent = dict.btnClose;
  }

  const focusMap = { 2: 'appName', 3: 'appPhone', 4: 'appEmail', 5: 'appProject' };
  const targetId = focusMap[currentStep];
  if (targetId && wizardModal.classList.contains('is-open')) {
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) el.focus();
    }, 60);
  }
}

function openAppPopup({ presetDisc = null, refProject = null } = {}) {
  const dict = I18N[currentLang];
  if (presetDisc) {
    selectedDiscs.clear();
    selectedDiscs.add(presetDisc);
  }
  syncAppPills();

  const projField = document.getElementById('appProject');
  if (refProject) {
    projField.value = `${dict.refPrefix}: ${refProject} — `;
  }

  document.querySelectorAll('.step-input').forEach((el) => el.classList.remove('is-error'));
  renderStep(1);
  openModal(wizardModal);
}

document.querySelectorAll('[data-open-wizard]').forEach((btn) => {
  btn.addEventListener('click', () => openAppPopup({ presetDisc: btn.dataset.presetDisc || null }));
});

document.querySelectorAll('#appPills .app-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    const d = pill.dataset.disc;
    if (selectedDiscs.has(d)) {
      if (selectedDiscs.size > 1) selectedDiscs.delete(d);
    } else {
      selectedDiscs.add(d);
    }
    syncAppPills();
  });
});

stepBackBtn.addEventListener('click', () => {
  if (currentStep > 1 && currentStep <= TOTAL_INPUT_STEPS) {
    renderStep(currentStep - 1);
  }
});

document.getElementById('appProject').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    stepForm.requestSubmit();
  }
});

stepForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (currentStep > TOTAL_INPUT_STEPS) {
    closeAllModals();
    return;
  }

  const requiredByStep = { 2: 'appName', 3: 'appPhone', 4: 'appEmail' };
  const reqId = requiredByStep[currentStep];
  if (reqId) {
    const input = document.getElementById(reqId);
    const val = input.value.trim();
    const invalidEmail = reqId === 'appEmail' && !val.includes('@');
    if (!val || invalidEmail) {
      input.classList.add('is-error');
      input.focus();
      return;
    }
    input.classList.remove('is-error');
  }

  if (currentStep < TOTAL_INPUT_STEPS) {
    renderStep(currentStep + 1);
    return;
  }

  const name = document.getElementById('appName').value.trim();
  document.getElementById('receiptName').textContent = name.split(' ')[0] || '';
  renderStep(6);
  showToast(I18N[currentLang].toastSent);
});

document.querySelectorAll('.step-input').forEach((input) => {
  input.addEventListener('input', () => input.classList.remove('is-error'));
});

/* ==========================================================================
   8. Live Multilingual Switcher (PT / EN / ES)
   ========================================================================== */
function getByPath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

const LANG_ORDER = ['pt', 'en', 'es'];
const langCircleBtn = document.getElementById('langCircleBtn');

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  const dict = I18N[lang];

  document.documentElement.lang = dict.htmlLang;

  if (langCircleBtn) {
    langCircleBtn.textContent = lang.toUpperCase();
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = getByPath(dict, el.dataset.i18n);
    if (typeof val === 'string') el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-tags]').forEach((container) => {
    const discKey = container.dataset.i18nTags;
    const tags = dict.acc[discKey]?.tags || [];
    container.innerHTML = tags.map((t) => `<span class="acc-tag">${t}</span>`).join('');
  });

  document.getElementById('appName').placeholder = dict.phName;
  document.getElementById('appPhone').placeholder = dict.phPhone;
  document.getElementById('appEmail').placeholder = dict.phEmail;
  document.getElementById('appProject').placeholder = dict.phProject;

  renderStatement();
  renderWideProjects();
  renderStep(currentStep);

  if (projectModal.classList.contains('is-open')) {
    renderProjectSheet(activeProjectIndex);
  }
}

if (langCircleBtn) {
  langCircleBtn.addEventListener('click', () => {
    const nextIdx = (LANG_ORDER.indexOf(currentLang) + 1) % LANG_ORDER.length;
    applyLanguage(LANG_ORDER[nextIdx]);
  });
}

/* ==========================================================================
   9. Elastic Bendable Footer Hairline
   ========================================================================== */
const bendWrap = document.getElementById('bendLineWrap');
const bendPath = document.getElementById('bendLinePath');
let bendAnim = null;

if (bendWrap && bendPath) {
  let currentY = 20;
  let targetY = 20;
  let velocity = 0;
  let currentX = 600;

  function animateBend() {
    const force = (targetY - currentY) * 0.14;
    velocity = (velocity + force) * 0.78;
    currentY += velocity;
    bendPath.setAttribute('d', `M 0 20 Q ${currentX.toFixed(1)} ${currentY.toFixed(2)} 1200 20`);

    if (Math.abs(targetY - currentY) > 0.08 || Math.abs(velocity) > 0.08) {
      bendAnim = requestAnimationFrame(animateBend);
    } else {
      bendPath.setAttribute('d', `M 0 20 Q ${currentX.toFixed(1)} ${targetY} 1200 20`);
      bendAnim = null;
    }
  }

  bendWrap.addEventListener('mousemove', (e) => {
    const rect = bendWrap.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = e.clientY - rect.top;
    currentX = Math.max(120, Math.min(1080, relX * 1200));
    targetY = Math.max(4, Math.min(36, relY));
    if (!bendAnim) bendAnim = requestAnimationFrame(animateBend);
  });

  bendWrap.addEventListener('mouseleave', () => {
    targetY = 20;
    if (!bendAnim) bendAnim = requestAnimationFrame(animateBend);
  });
}

/* ==========================================================================
   Keyboard Navigation
   ========================================================================== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAllModals();
    return;
  }
  if (projectModal.classList.contains('is-open')) {
    if (e.key === 'ArrowRight') renderProjectSheet(activeProjectIndex + 1);
    if (e.key === 'ArrowLeft') renderProjectSheet(activeProjectIndex - 1);
  }
});

// Boot
initHeroReel();
applyLanguage('pt');
updateCtaVisibility();
