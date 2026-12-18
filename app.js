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
    backLabel: 'Voltar',
    backPortfolio: 'Voltar ao portfólio',
    whatWeDo: 'O que fazemos',
    heroMicroLead: 'Lançamentos imobiliários',
    statementLead: 'Elevamos a percepção de valor do seu empreendimento para maximizar o VGV',
    statementMuted: 'com uma metodologia completa de lançamento imobiliário.',
    closingHeadline: 'Vamos construir o próximo lançamento?',
    closingCities: 'São Paulo · Balneário Camboriú · Rio de Janeiro · Trancoso · Global',
    footerOrigin: 'São Paulo · Brasil',
    nextProject: 'Próximo projeto',
    viewProject: 'Ver projeto',
    step1Q: 'O que vamos criar juntos?',
    step2Q: 'Qual o seu nome?',
    step3Q: 'Qual o seu WhatsApp?',
    step4Q: 'Qual o seu e-mail?',
    step5Q: 'Conte sobre o empreendimento',
    step6Q: 'Recebido.',
    step6Thanks: 'Obrigado',
    step6After: 'Nossa equipe retorna em breve.',
    btnContinue: 'Continuar',
    btnSend: 'Enviar',
    btnClose: 'Fechar',
    phName: 'Seu nome',
    phPhone: '(11) 99999-9999',
    phEmail: 'nome@empresa.com.br',
    phProject: 'Cidade, estágio do lançamento ou objetivo',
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
    backLabel: 'Back',
    backPortfolio: 'Back to portfolio',
    whatWeDo: 'What we do',
    heroMicroLead: 'Real estate launches',
    statementLead: 'We elevate the perceived value of your development to maximize GDV',
    statementMuted: 'through a complete real estate launch methodology.',
    closingHeadline: 'Ready to shape your next launch?',
    closingCities: 'São Paulo · Balneário Camboriú · Rio de Janeiro · Trancoso · Global',
    footerOrigin: 'São Paulo · Brazil',
    nextProject: 'Next project',
    viewProject: 'View project',
    step1Q: 'What are we building together?',
    step2Q: 'What is your name?',
    step3Q: 'What is your WhatsApp?',
    step4Q: 'What is your email?',
    step5Q: 'Tell us about the development',
    step6Q: 'Received.',
    step6Thanks: 'Thank you',
    step6After: 'Our direction team will reach out shortly.',
    btnContinue: 'Continue',
    btnSend: 'Send',
    btnClose: 'Close',
    phName: 'Your name',
    phPhone: '+1 (555) 000-0000',
    phEmail: 'name@company.com',
    phProject: 'City, launch stage, or key objective',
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
    backLabel: 'Volver',
    backPortfolio: 'Volver al portafolio',
    whatWeDo: 'Lo que hacemos',
    heroMicroLead: 'Lanzamientos inmobiliarios',
    statementLead: 'Elevamos la percepción de valor de tu desarrollo para maximizar el VGV',
    statementMuted: 'con una metodología completa de lanzamiento inmobiliario.',
    closingHeadline: '¿Construimos el próximo lanzamiento?',
    closingCities: 'São Paulo · Balneário Camboriú · Rio de Janeiro · Trancoso · Global',
    footerOrigin: 'São Paulo · Brasil',
    nextProject: 'Siguiente proyecto',
    viewProject: 'Ver proyecto',
    step1Q: '¿Qué vamos a crear juntos?',
    step2Q: '¿Cuál es tu nombre?',
    step3Q: '¿Cuál es tu WhatsApp?',
    step4Q: '¿Cuál es tu correo?',
    step5Q: 'Cuéntanos sobre el desarrollo',
    step6Q: 'Recibido.',
    step6Thanks: 'Gracias',
    step6After: 'Nuestro equipo responderá muy pronto.',
    btnContinue: 'Continuar',
    btnSend: 'Enviar',
    btnClose: 'Cerrar',
    phName: 'Tu nombre',
    phPhone: '+55 (11) 99999-9999',
    phEmail: 'nombre@empresa.com',
    phProject: 'Ciudad, etapa del lanzamiento u objetivo',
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

  const microWords = document.querySelectorAll('#heroMicroRotator .hero-micro__word');
  let microIdx = 0;

  setInterval(() => {
    heroIndex = (heroIndex + 1) % HERO_REEL.length;
    const slides = heroSlidesEl.querySelectorAll('.hero-slide');
    slides.forEach((s, i) => s.classList.toggle('is-active', i === heroIndex));

    if (microWords.length > 1) {
      const prevIdx = microIdx;
      microIdx = (microIdx + 1) % microWords.length;
      microWords.forEach((w, i) => {
        w.classList.remove('is-active', 'is-exit');
        if (i === prevIdx) w.classList.add('is-exit');
        if (i === microIdx) w.classList.add('is-active');
      });
    }
  }, 2400);
}

/* ==========================================================================
   2. Centered Statement — Smooth Scroll-Scrubbed Character Reveal
   ========================================================================== */
const statementSection = document.getElementById('statementSection');
const statementHeadline = document.getElementById('statementHeadline');
let scrubChars = [];

function renderStatement() {
  const dict = I18N[currentLang];
  statementHeadline.innerHTML = `${dict.statementLead} <span class="muted-span">${dict.statementMuted}</span>`;
  scrubChars = [];

  function wrapChars(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const wordWrap = document.createElement('span');
          wordWrap.className = 'char-word';
          for (const ch of Array.from(part)) {
            const cSpan = document.createElement('span');
            cSpan.className = 'scrub-char';
            cSpan.textContent = ch;
            wordWrap.appendChild(cSpan);
            scrubChars.push(cSpan);
          }
          frag.appendChild(wordWrap);
        }
      });
      node.parentNode.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(wrapChars);
    }
  }

  wrapChars(statementHeadline);
  if (typeof updateScrollEffects === 'function') updateScrollEffects(true);
}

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
   4. Projects Mosaic (Desktop Hover Swap + Mobile Hold-Only Reveal)
   ========================================================================== */
const wideProjectsStack = document.getElementById('wideProjectsStack');
const projectCursorPill = document.getElementById('projectCursorPill');
const projectControllers = [];

function clearProjectTimers() {
  projectControllers.forEach((ctrl) => ctrl.stop());
  projectControllers.length = 0;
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

    const framesWrap = card.querySelector('.wide-project__frames');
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

    projectControllers.push({ card, framesWrap, start: startPreview, stop: stopPreview });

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
    } else {
      // Touch: photos stay pure while scrolling; title & swap appear ONLY while holding finger on card
      let holdTimer = null;
      let startX = 0;
      let startY = 0;
      let suppressNextClick = false;

      card.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches.length !== 1) return;
          const t = e.touches[0];
          startX = t.clientX;
          startY = t.clientY;
          suppressNextClick = false;
          clearTimeout(holdTimer);
          holdTimer = setTimeout(() => {
            suppressNextClick = true;
            card.classList.add('is-pressed');
            startPreview(true);
          }, 160);
        },
        { passive: true }
      );

      card.addEventListener(
        'touchmove',
        (e) => {
          if (!holdTimer && !card.classList.contains('is-pressed')) return;
          const t = e.touches[0];
          if (Math.hypot(t.clientX - startX, t.clientY - startY) > 8) {
            clearTimeout(holdTimer);
            holdTimer = null;
            if (card.classList.contains('is-pressed')) {
              card.classList.remove('is-pressed');
              stopPreview();
            }
          }
        },
        { passive: true }
      );

      const endHold = () => {
        clearTimeout(holdTimer);
        holdTimer = null;
        if (card.classList.contains('is-pressed')) {
          card.classList.remove('is-pressed');
          stopPreview();
        }
      };

      card.addEventListener('touchend', endHold, { passive: true });
      card.addEventListener('touchcancel', endHold, { passive: true });
      card.addEventListener('contextmenu', (e) => e.preventDefault());

      card.addEventListener('click', (e) => {
        if (suppressNextClick) {
          suppressNextClick = false;
          e.preventDefault();
          return;
        }
        openProjectSheet(idx);
      });
    }

    if (!isTouchOnly) {
      card.addEventListener('click', () => openProjectSheet(idx));
    }

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectSheet(idx);
      }
    });

    wideProjectsStack.appendChild(card);
  });

  if (typeof updateScrollEffects === 'function') updateScrollEffects(true);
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
   6. Modals & Full-Screen Fluid Editorial Project Page
   ========================================================================== */
const wizardModal = document.getElementById('wizardModal');
const projectModal = document.getElementById('projectModal');
const projectSheet = document.getElementById('projectSheet');
let hasModalHistoryEntry = false;

function closeAllModals(fromPopState = false) {
  const wasOpen = projectModal.classList.contains('is-open') || wizardModal.classList.contains('is-open');
  [wizardModal, projectModal].forEach((m) => {
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
  });
  document.body.classList.remove('modal-open');
  updateCtaVisibility();

  if (wasOpen && hasModalHistoryEntry && !fromPopState) {
    hasModalHistoryEntry = false;
    try { history.back(); } catch (_) {}
  } else if (fromPopState) {
    hasModalHistoryEntry = false;
  }
}

function openModal(el) {
  [wizardModal, projectModal].forEach((m) => {
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
  });
  if (projectCursorPill) projectCursorPill.classList.remove('is-visible');
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  updateCtaVisibility();

  if (!hasModalHistoryEntry) {
    hasModalHistoryEntry = true;
    try { history.pushState({ koreModal: true }, ''); } catch (_) {}
  }
}

window.addEventListener('popstate', () => {
  if (projectModal.classList.contains('is-open') || wizardModal.classList.contains('is-open')) {
    closeAllModals(true);
  }
});

[wizardModal, projectModal].forEach((m) => {
  m.addEventListener('click', (e) => {
    if (e.target === m) closeAllModals();
  });
});

document.querySelectorAll('[data-close-modals]').forEach((btn) => {
  btn.addEventListener('click', () => closeAllModals());
});

let activeProjectIndex = 0;

function renderProjectSheet(index) {
  activeProjectIndex = ((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[activeProjectIndex];
  const nextP = PROJECTS[(activeProjectIndex + 1) % PROJECTS.length];
  const localized = p.i18n[currentLang];

  document.getElementById('psHeroImg').src = p.frames[0];
  document.getElementById('psHeroImg').alt = p.title;
  document.getElementById('psTitle').textContent = p.title;
  document.getElementById('psSub').textContent = `${p.location} · ${localized.category}`;
  document.getElementById('psText').textContent = localized.summary;

  const nextTitleEl = document.getElementById('psNextTitle');
  if (nextTitleEl && nextP) nextTitleEl.textContent = nextP.title;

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
  projectSheet.scrollTop = 0;
}

document.getElementById('psCloseBtn').addEventListener('click', () => closeAllModals());
const psBackBtn = document.getElementById('psBackBtn');
if (psBackBtn) psBackBtn.addEventListener('click', () => closeAllModals());
const psBackFootBtn = document.getElementById('psBackFootBtn');
if (psBackFootBtn) psBackFootBtn.addEventListener('click', () => closeAllModals());

document.getElementById('psNextBtn').addEventListener('click', () => {
  renderProjectSheet(activeProjectIndex + 1);
});
document.getElementById('psStartBtn').addEventListener('click', () => {
  const p = PROJECTS[activeProjectIndex];
  openAppPopup({ refProject: p ? p.title : null });
});

// Gentle BR WhatsApp auto-mask when typing digits without international '+'
const appPhoneInput = document.getElementById('appPhone');
if (appPhoneInput) {
  appPhoneInput.addEventListener('input', (e) => {
    const raw = e.target.value;
    if (raw.startsWith('+')) return;
    const digits = raw.replace(/\D/g, '').slice(0, 11);
    let formatted = digits;
    if (digits.length > 6) {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2, digits.length - 4)}-${digits.slice(-4)}`;
    } else if (digits.length > 2) {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }
    e.target.value = formatted;
  });
}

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

/* ==========================================================================
   10. Liquid-Silk Scroll Choreography (dt-Normalized Damped Interpolation)
   ========================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroReelEl = document.getElementById('heroReel');
const heroBrandLockup = document.querySelector('.hero-brand-lockup');
const heroMicroEl = document.getElementById('heroMicro');
const disciplinesLeadEl = document.querySelector('.disciplines-lead');
const accItemEls = Array.from(document.querySelectorAll('#accordionList .acc-item'));

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

// Damped visual states so elements glide instead of snapping with scroll ticks
const motionState = {
  heroP: 0,
  statementP: 0,
  statementFloat: 0,
  cards: [],
  lead: 0,
  acc: accItemEls.map(() => 0),
  closing: 0
};

let motionRaf = null;
let lastFrameTime = 0;

function ensureCardStateLength() {
  while (motionState.cards.length < projectControllers.length) {
    motionState.cards.push({ enter: 0, travel: 0.5 });
  }
  motionState.cards.length = projectControllers.length;
}

function readScrollTargets() {
  const vh = window.innerHeight || 800;
  const sy = window.scrollY || 0;

  // Batched DOM reads (zero interleaved writes)
  const heroH = heroReelEl ? heroReelEl.offsetHeight || vh : vh;
  const heroP = clamp01(sy / heroH);

  let statementP = 0;
  let statementFloat = 0;
  if (statementHeadline) {
    const r = statementHeadline.getBoundingClientRect();
    const span = vh * 0.72 + r.height * 0.45;
    statementP = clamp01((vh * 0.94 - r.top) / span);
    statementFloat = smoothstep(clamp01((vh * 1.02 - r.top) / (vh * 0.45)));
  }

  const cardTargets = projectControllers.map(({ card }) => {
    const r = card.getBoundingClientRect();
    const enter = smoothstep(clamp01((vh * 1.06 - r.top) / (vh * 0.56)));
    const travel = clamp01((vh - r.top) / (vh + r.height));
    return { enter, travel };
  });

  let lead = 1;
  if (disciplinesLeadEl) {
    const r = disciplinesLeadEl.getBoundingClientRect();
    lead = smoothstep(clamp01((vh * 1.02 - r.top) / (vh * 0.42)));
  }

  const acc = accItemEls.map((item) => {
    const r = item.getBoundingClientRect();
    return smoothstep(clamp01((vh * 1.02 - r.top) / (vh * 0.4)));
  });

  let closing = 1;
  if (closingSection) {
    const r = closingSection.getBoundingClientRect();
    closing = smoothstep(clamp01((vh * 1.02 - r.top) / (vh * 0.46)));
  }

  return { sy, heroP, statementP, statementFloat, cardTargets, lead, acc, closing };
}

function applyMotionState(sy) {
  // 1. Subtle Hero Parallax & Lift
  if (heroSlidesEl) {
    heroSlidesEl.style.transform = `translate3d(0, ${(motionState.heroP * 36).toFixed(2)}px, 0)`;
  }
  if (heroBrandLockup && sy > 2) {
    heroBrandLockup.style.animation = 'none';
    heroBrandLockup.style.opacity = (1 - motionState.heroP * 0.7).toFixed(3);
    heroBrandLockup.style.transform = `translate3d(0, ${(-motionState.heroP * 22).toFixed(2)}px, 0)`;
  } else if (heroBrandLockup && sy <= 2 && heroBrandLockup.style.animation === 'none') {
    heroBrandLockup.style.opacity = '1';
    heroBrandLockup.style.transform = 'translate3d(0, 0, 0)';
  }
  if (heroMicroEl && sy > 2) {
    heroMicroEl.style.animation = 'none';
    heroMicroEl.style.opacity = Math.max(0, 1 - motionState.heroP * 1.6).toFixed(3);
    heroMicroEl.style.transform = `translate3d(0, ${(-motionState.heroP * 18).toFixed(2)}px, 0)`;
  } else if (heroMicroEl && sy <= 2 && heroMicroEl.style.animation === 'none') {
    heroMicroEl.style.opacity = '1';
    heroMicroEl.style.transform = 'translate3d(0, 0, 0)';
  }

  // 2. Statement Character-by-Character Illumination (Pure Opacity, Wide Soft Wave)
  if (statementHeadline) {
    const blockLift = (1 - motionState.statementFloat) * 12;
    statementHeadline.style.transform = `translate3d(0, ${blockLift.toFixed(2)}px, 0)`;
  }
  if (scrubChars.length > 0) {
    const total = scrubChars.length;
    const progress = motionState.statementP;
    const feather = 0.28;

    for (let i = 0; i < total; i += 1) {
      const charStart = (i / total) * (1 - feather);
      const local = smoothstep(clamp01((progress - charStart) / feather));
      scrubChars[i].style.opacity = (0.16 + 0.84 * local).toFixed(3);
    }
  }

  // 3. Portfolio Cards — Dreamy Glide Fade-In / Fade-Out + Damped Inner Parallax
  for (let i = 0; i < projectControllers.length; i += 1) {
    const { card, framesWrap } = projectControllers[i];
    const st = motionState.cards[i];
    if (!st) continue;

    const opacity = 0.2 + 0.8 * st.enter;
    const lift = (1 - st.enter) * 18;
    const scale = 0.992 + 0.008 * st.enter;

    card.style.opacity = opacity.toFixed(3);
    card.style.transform = `translate3d(0, ${lift.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;

    if (framesWrap) {
      const parallaxY = (st.travel - 0.5) * -18;
      framesWrap.style.transform = `translate3d(0, ${parallaxY.toFixed(2)}px, 0)`;
    }
  }

  // 4. Accordion Lead & Rows — Soft Fade In / Fade Out
  if (disciplinesLeadEl) {
    const e = motionState.lead;
    disciplinesLeadEl.style.opacity = (0.2 + 0.8 * e).toFixed(3);
    disciplinesLeadEl.style.transform = `translate3d(0, ${((1 - e) * 12).toFixed(2)}px, 0)`;
  }

  for (let i = 0; i < accItemEls.length; i += 1) {
    const e = motionState.acc[i];
    accItemEls[i].style.opacity = (0.2 + 0.8 * e).toFixed(3);
    accItemEls[i].style.transform = `translate3d(0, ${((1 - e) * 14).toFixed(2)}px, 0)`;
  }

  // 5. Closing Section — Soft Glide
  if (closingSection) {
    const e = motionState.closing;
    closingSection.style.opacity = (0.2 + 0.8 * e).toFixed(3);
    closingSection.style.transform = `translate3d(0, ${((1 - e) * 16).toFixed(2)}px, 0)`;
  }
}

function stepMotion(now) {
  const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 1 / 60;
  lastFrameTime = now;

  ensureCardStateLength();
  const t = readScrollTargets();
  const kText = 1 - Math.exp(-5.4 * dt);
  const kCard = 1 - Math.exp(-5.0 * dt);
  const kHero = 1 - Math.exp(-7.5 * dt);

  let moving = false;
  const lerpVal = (cur, target, k) => {
    const diff = target - cur;
    if (Math.abs(diff) > 0.0006) {
      moving = true;
      return cur + diff * k;
    }
    return target;
  };

  motionState.heroP = lerpVal(motionState.heroP, t.heroP, kHero);
  motionState.statementP = lerpVal(motionState.statementP, t.statementP, kText);
  motionState.statementFloat = lerpVal(motionState.statementFloat, t.statementFloat, kText);
  motionState.lead = lerpVal(motionState.lead, t.lead, kCard);
  motionState.closing = lerpVal(motionState.closing, t.closing, kCard);

  for (let i = 0; i < t.cardTargets.length; i += 1) {
    motionState.cards[i].enter = lerpVal(motionState.cards[i].enter, t.cardTargets[i].enter, kCard);
    motionState.cards[i].travel = lerpVal(motionState.cards[i].travel, t.cardTargets[i].travel, kCard);
  }

  for (let i = 0; i < t.acc.length; i += 1) {
    motionState.acc[i] = lerpVal(motionState.acc[i], t.acc[i], kCard);
  }

  applyMotionState(t.sy);

  if (moving) {
    motionRaf = requestAnimationFrame(stepMotion);
  } else {
    motionRaf = null;
    lastFrameTime = 0;
  }
}

function updateScrollEffects(snap = false) {
  if (prefersReducedMotion) {
    scrubChars.forEach((ch) => {
      ch.style.opacity = '1';
    });
    return;
  }

  ensureCardStateLength();
  if (snap) {
    const t = readScrollTargets();
    motionState.heroP = t.heroP;
    motionState.statementP = t.statementP;
    motionState.statementFloat = t.statementFloat;
    motionState.lead = t.lead;
    motionState.closing = t.closing;
    for (let i = 0; i < t.cardTargets.length; i += 1) {
      motionState.cards[i].enter = t.cardTargets[i].enter;
      motionState.cards[i].travel = t.cardTargets[i].travel;
    }
    for (let i = 0; i < t.acc.length; i += 1) {
      motionState.acc[i] = t.acc[i];
    }
    applyMotionState(t.sy);
    return;
  }

  if (!motionRaf) {
    lastFrameTime = 0;
    motionRaf = requestAnimationFrame(stepMotion);
  }
}

window.addEventListener('scroll', () => updateScrollEffects(false), { passive: true });
window.addEventListener('resize', () => updateScrollEffects(false), { passive: true });

// Weightless Damped Inertia Scroll (Fine-Pointer Desktop Only; Mobile Uses Native Momentum)
function initSmoothDesktopScroll() {
  if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

  let currentY = window.scrollY;
  let targetY = window.scrollY;
  let animating = false;
  let prevTime = 0;

  function maxScrollY() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function step(now) {
    const dt = prevTime ? Math.min((now - prevTime) / 1000, 0.05) : 1 / 60;
    prevTime = now;
    const diff = targetY - currentY;
    if (Math.abs(diff) < 0.35) {
      currentY = targetY;
      window.scrollTo(0, currentY);
      animating = false;
      prevTime = 0;
      return;
    }
    const k = 1 - Math.exp(-5.8 * dt);
    currentY += diff * k;
    window.scrollTo(0, currentY);
    requestAnimationFrame(step);
  }

  window.addEventListener(
    'wheel',
    (e) => {
      if (document.body.classList.contains('modal-open') || e.ctrlKey) return;
      e.preventDefault();
      if (!animating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      const delta = e.deltaMode === 1 ? e.deltaY * 28 : e.deltaY;
      targetY = Math.max(0, Math.min(maxScrollY(), targetY + delta * 0.74));
      if (!animating) {
        animating = true;
        prevTime = 0;
        requestAnimationFrame(step);
      }
    },
    { passive: false }
  );

  // Sync smoothly if user drags scrollbar or uses keyboard arrows
  window.addEventListener(
    'scroll',
    () => {
      if (!animating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    },
    { passive: true }
  );

  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      currentY = window.scrollY;
      targetY = 0;
      if (!animating) {
        animating = true;
        prevTime = 0;
        requestAnimationFrame(step);
      }
    });
  });
}

// Boot
initHeroReel();
applyLanguage('pt');
updateCtaVisibility();
updateScrollEffects(true);
initSmoothDesktopScroll();
