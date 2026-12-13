/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  FileDown,
  Instagram,
  Linkedin,
  LoaderCircle,
  Menu,
  Pause,
  Play,
  RotateCcw,
  X,
  Youtube,
} from 'lucide-react';
import { LegalPage, type LegalRoute } from './LegalPages';

/**
 * URL della Web App di Google Apps Script (/exec) per la lista d'attesa.
 * Incolla qui l'URL ottenuto dopo il deploy della Web App.
 */
const WAITLIST_ENDPOINT = '';

const SPARK_CONFIG = {
  sparkColor: '#F0F6FC',
  glowColor: '#D8ECF8',
  glowStdDeviation: 1.5,
  glowOpacity: 0.25,
  jitterScale: 0.8,
  baseStrokeWidth: 2,
  sparkStrokeWidth: 2,
  arcMinIntervalMs: 5000,
  arcMaxIntervalMs: 8000,
  arcDurationMs: 180,
};

const pathL = 'M 122 20 L 122 78 Q 122 92 136 92 L 158 92';
const pathFirstO = 'M 244 48 A 35 35 0 1 0 244 64';
const pathSlashHero = 'M 259 12 L 241 146';
const pathSecondO = 'M 262 64 A 35 35 0 1 0 262 48';
const pathP = 'M 348 92 L 348 20 L 376 20 A 18 18 0 0 1 376 56 L 348 56';
const pathSlashTitle = 'M 256 12 L 244 100';

const valImg = '/assets/Valentina-BIrzog3g.webp';
const gabImg = '/assets/Gabriele-dC9VqZ5B.PNG';

const PHOTO_CONVEGNO_ANSIA =
  '/assets/aistudio/1_Grande_-_Convegno_Gabri_ansia_729d2ef7.jpg';
const PHOTO_WORKSHOP_MOVIMENTO =
  '/assets/aistudio/2_Grande_-_Workshop_movimento_c5f2fa41.jpg';
const PHOTO_CONVEGNO_VALE_GABRI =
  '/assets/aistudio/3_Galleria_-_Convegno_Valentina_e_Gabri_Fondazione_Friuli_2d209ccd.jpg';
const PHOTO_CONVEGNO_PROGETTISTA =
  '/assets/aistudio/4_Galleria_-_Convegno_Una_progettista_1cdeda39.jpg';
const PHOTO_WORKSHOP_GRUPPO =
  '/assets/aistudio/5_Galleria_-_Workshop_Ti_conosci_davvero_82e8cb83.jpg';
const PHOTO_WORKSHOP_POSTIT =
  '/assets/aistudio/6_Galleria_-_Workshop_post-it_d9b89ac1.jpg';

interface EditionPhoto {
  src: string;
  alt: string;
  objectPosition?: string;
}

/**
 * Foto delle prime edizioni (Convegno in Fondazione Friuli e Workshop).
 */
const EDITION_PHOTOS: EditionPhoto[] = [
  {
    src: PHOTO_CONVEGNO_VALE_GABRI,
    alt: 'Convegno in Fondazione Friuli: Valentina Palazzo e Gabriele Papparella davanti alla platea',
    objectPosition: 'object-[50%_55%]',
  },
  {
    src: PHOTO_CONVEGNO_PROGETTISTA,
    alt: 'Convegno in Fondazione Friuli: progettazione delle abitudini e lavoro con la platea',
    objectPosition: 'object-center',
  },
  {
    src: PHOTO_WORKSHOP_GRUPPO,
    alt: 'Workshop LO/OP: lavoro in piccolo gruppo con Valentina Palazzo',
    objectPosition: 'object-center',
  },
  {
    src: PHOTO_WORKSHOP_POSTIT,
    alt: 'Workshop LO/OP: mappatura delle abitudini con i post-it al tavolo di lavoro',
    objectPosition: 'object-center',
  },
];

interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

/**
 * Testimonianze dalle prime edizioni.
 * Finché questo array è vuoto, il blocco testimonianze resta nascosto.
 * Per attivarle, aggiungi 2-3 oggetti nel formato:
 * {
 *   quote: 'Testo della testimonianza...',
 *   name: 'Nome Cognome',
 *   role: 'Professione / Ruolo',
 * }
 */
const TESTIMONIALS: Testimonial[] = [];

const THREE_WAYS = [
  {
    mode: 'Online',
    title: 'Mentorship',
    description: 'Con Valentina, con Gabriele o con entrambi.',
  },
  {
    mode: 'In presenza',
    title: 'Eventi di un giorno',
    description: 'Una giornata intensa di teoria e pratica.',
  },
  {
    mode: 'In residenza',
    title: 'Ritiri di un weekend',
    description: 'Due giorni da dedicare alla propria salute.',
  },
];

const WAITLIST_INTERESTS = [
  'Workshop di un giorno a Milano',
  'Ritiro di un weekend',
  'Mentorship online',
  'LO/OP per la mia azienda',
] as const;

interface InstagramLink {
  title: string;
  profile: string;
  url: string;
}

/**
 * Link reali a post e reel Instagram.
 * Finché questo array è vuoto, l'intera sezione Instagram resta nascosta.
 * Esempio di voci da inserire:
 * {
 *   title: 'Titolo del contenuto',
 *   profile: '@imvalentinapalazzo',
 *   url: 'https://www.instagram.com/...',
 * }
 */
const INSTAGRAM_LINKS: InstagramLink[] = [];

function BreathingSection({
  onNavigate,
}: {
  onNavigate: (target: string) => void;
}) {
  const [isRunning, setIsRunning] = useState(true);
  const [time, setTime] = useState(0); // in seconds, 0 to 10
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isRunning) return;
    const intervalMs = 50;
    const interval = setInterval(() => {
      setTime((prev) => {
        const next = prev + intervalMs / 1000;
        if (next >= 10) {
          setCycles((c) => c + 1);
          return 0;
        }
        return next;
      });
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isRunning]);

  const isInhale = time < 4;
  const phaseLabel = isInhale ? 'Inspira' : 'Espira';
  const secondsLeft = isInhale ? Math.ceil(4 - time) : Math.ceil(10 - time);

  // Cosine easing for smooth organic expansion and contraction
  // 0 to 4s: scale 0.68 to 1.18
  // 4 to 10s: scale 1.18 down to 0.68
  let scale = 0.68;
  if (isInhale) {
    const p = time / 4;
    scale = 0.68 + 0.5 * (0.5 - 0.5 * Math.cos(Math.PI * p));
  } else {
    const p = (time - 4) / 6;
    scale = 1.18 - 0.5 * (0.5 - 0.5 * Math.cos(Math.PI * p));
  }

  // 10-second total cycle progress (0% to 100%)
  const totalProgress = (time / 10) * 100;
  const circumference = 2 * Math.PI * 140; // ~879.64

  const handleReset = () => {
    setTime(0);
    setCycles(0);
  };

  return (
    <section
      id="provalo-adesso"
      className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Title */}
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white mb-3 font-title">
            Provalo adesso
          </h2>
          <p className="text-base sm:text-lg text-white/80 font-normal">
            4 secondi inspiro · 6 secondi espiro
          </p>
          <p className="text-base sm:text-lg text-white mt-4 max-w-2xl mx-auto leading-relaxed font-normal">
            Sincronizza il tuo respiro con la sfera. L'espirazione prolungata
            attiva il nervo vago, invia al cervello il segnale biologico per
            uscire dal pilota automatico e fa{' '}
            <strong className="font-bold text-white">altre due cose</strong>{' '}
            molto importanti. Vuoi scoprirle? Entra in lista d'attesa: te le
            spieghiamo e ti mandiamo la pagina del workbook sul loop delle
            abitudini.
          </p>
        </div>

        {/* Breathing Sphere Stage */}
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center my-6 select-none">
          {/* Atmospheric background glow */}
          <div
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-400/15 via-white/10 to-transparent blur-3xl transition-opacity duration-500 pointer-events-none"
            style={{
              opacity: isInhale ? 0.85 : 0.4,
              transform: `scale(${scale * 1.3})`,
            }}
          />

          {/* SVG Orbit and Progress Rings */}
          <svg
            viewBox="0 0 320 320"
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          >
            {/* Outer static hairline ring */}
            <circle
              cx="160"
              cy="160"
              r="140"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
            {/* Dynamic progress ring */}
            <circle
              cx="160"
              cy="160"
              r="140"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1.5"
              strokeDasharray={circumference}
              strokeDashoffset={
                circumference - (circumference * totalProgress) / 100
              }
              strokeLinecap="round"
              transform="rotate(-90 160 160)"
            />

            {/* Orbiting dashed streams scaling with breath */}
            <circle
              cx="160"
              cy="160"
              r="112"
              fill="none"
              stroke="rgba(216,236,248,0.3)"
              strokeWidth="1.2"
              strokeDasharray="6 14"
              className="spark-stream-b"
              style={{
                transformOrigin: '160px 160px',
                transform: `scale(${scale})`,
              }}
            />
            <circle
              cx="160"
              cy="160"
              r="86"
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1"
              strokeDasharray="4 12"
              className="spark-stream-a"
              style={{
                transformOrigin: '160px 160px',
                transform: `scale(${scale})`,
              }}
            />
          </svg>

          {/* Central Bioluminescent Breathing Sphere */}
          <div
            className="relative rounded-full flex flex-col items-center justify-center transition-transform duration-75 ease-out shadow-2xl"
            style={{
              width: '180px',
              height: '180px',
              transform: `scale(${scale})`,
              background:
                'radial-gradient(circle at 35% 32%, rgba(255, 255, 255, 0.95) 0%, rgba(216, 236, 248, 0.7) 26%, rgba(15, 23, 42, 0.9) 70%, rgba(5, 6, 8, 0.98) 100%)',
              border: '1.5px solid rgba(255, 255, 255, 0.45)',
              boxShadow: isInhale
                ? '0 0 55px rgba(216, 236, 248, 0.55), inset 0 0 35px rgba(255, 255, 255, 0.4)'
                : '0 0 25px rgba(216, 236, 248, 0.2), inset 0 0 20px rgba(255, 255, 255, 0.2)',
            }}
          >
            {/* Specular line sheen sweep inside sphere */}
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none opacity-40">
              <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent line-sheen-sweep" />
            </div>

            {/* Central Typography and Countdown */}
            <div className="relative z-10 text-center flex flex-col items-center justify-center">
              <span
                className="font-title text-xl sm:text-2xl font-bold tracking-tight text-white drop-shadow-md select-none transition-all duration-300"
                style={{ fontFamily: "'Comfortaa', sans-serif" }}
              >
                {phaseLabel}
              </span>
              <span className="font-mono text-sm sm:text-base font-semibold text-white/80 mt-1 tabular-nums">
                {secondsLeft}s
              </span>
            </div>
          </div>
        </div>

        {/* Phase Pill Indicators */}
        <div className="flex items-center gap-3 my-6 text-xs font-mono">
          <div
            className={`px-4 py-1.5 rounded-full border transition-all duration-300 ${
              isInhale
                ? 'bg-white/15 border-white text-white shadow-[0_0_15px_rgba(255,255,255,0.25)]'
                : 'bg-transparent border-white/15 text-white/40'
            }`}
          >
            Inspiro · 4s
          </div>
          <span className="text-white/20">·</span>
          <div
            className={`px-4 py-1.5 rounded-full border transition-all duration-300 ${
              !isInhale
                ? 'bg-white/15 border-white text-white shadow-[0_0_15px_rgba(255,255,255,0.25)]'
                : 'bg-transparent border-white/15 text-white/40'
            }`}
          >
            Espiro · 6s
          </div>
        </div>

        {/* Controls and Cycle Counter */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setIsRunning(!isRunning)}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/40 hover:border-white bg-[#0a0d12] hover:bg-white/10 text-xs text-white font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer"
            aria-label={
              isRunning ? 'Metti in pausa il respiro' : 'Riprendi il respiro'
            }
          >
            {isRunning ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pausa</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Avvia</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 hover:border-white/50 text-xs text-white/70 hover:text-white transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer"
            aria-label="Ricomincia il ciclo di respirazione"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          {cycles > 0 && (
            <span className="text-xs font-mono text-white/50 pl-2 tabular-nums">
              Cicli: {cycles}
            </span>
          )}
        </div>

        <div className="mt-8">
          <a
            href="#lista"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#lista');
            }}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white text-black font-medium text-sm tracking-wide border-2 border-white hover:bg-transparent hover:text-white transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
          >
            Mandamele
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [arcActive, setArcActive] = useState(false);
  const [arcPath, setArcPath] = useState('');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [copiedEmail, setCopiedEmail] = useState(false);

  // Stato della lista d'attesa (#lista)
  const [waitlistSource] = useState<string>(() => {
    if (typeof window === 'undefined') return 'diretto';
    const src = new URLSearchParams(window.location.search).get('src')?.trim();
    return src || 'diretto';
  });
  const [waitlistData, setWaitlistData] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    interessi: [] as string[],
    abitudine: '',
    consenso: false,
  });
  const [waitlistErrors, setWaitlistErrors] = useState<{
    nome?: string;
    email?: string;
    consenso?: string;
  }>({});
  const [waitlistStatus, setWaitlistStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [waitlistErrorMessage, setWaitlistErrorMessage] = useState('');

  const normalizeRoute = (pathname: string): '/' | LegalRoute => {
    const clean = pathname.replace(/\/+$/, '') || '/';
    if (
      clean === '/termini-e-condizioni' ||
      clean === '/privacy-policy' ||
      clean === '/cookie-policy'
    ) {
      return clean;
    }
    return '/';
  };

  const [currentRoute, setCurrentRoute] = useState<'/' | LegalRoute>(() =>
    typeof window !== 'undefined'
      ? normalizeRoute(window.location.pathname)
      : '/'
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const handleHashOrLoad = () => {
      const hash = window.location.hash;
      if (hash && normalizeRoute(window.location.pathname) === '/') {
        const id = decodeURIComponent(hash.slice(1));
        requestAnimationFrame(() => {
          setTimeout(() => scrollToSection(id), 80);
        });
      }
    };

    handleHashOrLoad();

    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
      handleHashOrLoad();
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashOrLoad);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashOrLoad);
    };
  }, []);

  const navigate = (target: string) => {
    setMobileMenuOpen(false);
    if (target.startsWith('#')) {
      const id = target.slice(1);
      const search = window.location.search || '';
      if (currentRoute !== '/') {
        window.history.pushState({}, '', `/${search}${target}`);
        setCurrentRoute('/');
        requestAnimationFrame(() => {
          setTimeout(() => scrollToSection(id), 80);
        });
      } else {
        window.history.replaceState({}, '', `/${search}${target}`);
        scrollToSection(id);
      }
      return;
    }

    const nextRoute = normalizeRoute(target);
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setCurrentRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const arcTimerRef = useRef<NodeJS.Timeout | null>(null);
  const arcTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const getRandomArcPath = () =>
    `M 244 56 Q 253 ${56 + (Math.random() - 0.5) * 8} 262 56`;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    const scheduleArc = () => {
      if (mediaQuery.matches) return;
      const delay =
        Math.floor(
          Math.random() *
            (SPARK_CONFIG.arcMaxIntervalMs - SPARK_CONFIG.arcMinIntervalMs)
        ) + SPARK_CONFIG.arcMinIntervalMs;

      arcTimerRef.current = setTimeout(() => {
        setArcPath(getRandomArcPath());
        setArcActive(true);
        arcTimeoutRef.current = setTimeout(() => {
          setArcActive(false);
          scheduleArc();
        }, SPARK_CONFIG.arcDurationMs);
      }, delay);
    };

    if (!mediaQuery.matches) {
      scheduleArc();
    }

    return () => {
      mediaQuery.removeEventListener('change', handleMotionChange);
      if (arcTimerRef.current) clearTimeout(arcTimerRef.current);
      if (arcTimeoutRef.current) clearTimeout(arcTimeoutRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('vale.palazzo@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const toggleWaitlistInterest = (interest: string) => {
    setWaitlistData((prev) => {
      const exists = prev.interessi.includes(interest);
      return {
        ...prev,
        interessi: exists
          ? prev.interessi.filter((item) => item !== interest)
          : [...prev.interessi, interest],
      };
    });
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { nome?: string; email?: string; consenso?: string } = {};

    if (!waitlistData.nome.trim()) {
      newErrors.nome = 'Inserisci il tuo nome';
    }

    if (!waitlistData.email.trim()) {
      newErrors.email = 'Inserisci la tua email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(waitlistData.email.trim())) {
      newErrors.email = 'Inserisci un indirizzo email valido';
    }

    if (!waitlistData.consenso) {
      newErrors.consenso =
        "Devi acconsentire per entrare nella lista d'attesa.";
    }

    if (Object.keys(newErrors).length > 0) {
      setWaitlistErrors(newErrors);
      return;
    }

    setWaitlistErrors({});
    setWaitlistErrorMessage('');

    const endpoint = WAITLIST_ENDPOINT.trim();
    if (!endpoint) {
      setWaitlistStatus('error');
      setWaitlistErrorMessage(
        "L'iscrizione automatica non è ancora attiva. Puoi scriverci direttamente all'indirizzo qui sotto."
      );
      return;
    }

    setWaitlistStatus('submitting');

    const payload = {
      nome: waitlistData.nome.trim(),
      email: waitlistData.email.trim(),
      whatsapp: waitlistData.whatsapp.trim(),
      interessi: waitlistData.interessi.join(', '),
      abitudine: waitlistData.abitudine.trim(),
      consenso: waitlistData.consenso,
      submittedAt: new Date().toISOString(),
      fonte: waitlistSource,
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const text = await response.text();
      if (text) {
        try {
          const parsed = JSON.parse(text);
          if (parsed && parsed.ok === false) {
            throw new Error(parsed.error || 'Errore server');
          }
        } catch (jsonErr) {
          if (jsonErr instanceof Error && jsonErr.message !== 'Unexpected end of JSON input') {
            // Se la risposta non è JSON valido ma HTTP 200 (es. redirect Apps Script), verifichiamo se contiene errori espliciti
            if (text.toLowerCase().includes('"ok":false')) {
              throw jsonErr;
            }
          }
        }
      }

      setWaitlistStatus('success');
    } catch {
      setWaitlistStatus('error');
      setWaitlistErrorMessage(
        "Non siamo riusciti a registrare la richiesta. Riprova tra poco oppure scrivici direttamente all'indirizzo qui sotto."
      );
    }
  };

  return (
    <div className="min-h-screen lab-ambient-bg text-white font-sans selection:bg-white selection:text-black flex flex-col justify-between">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-[#06080b]/85 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="font-title text-sm tracking-wider font-bold text-white hover:text-white/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-full px-2 py-1"
          >
            LO/OP
          </a>

          <nav
            aria-label="Navigazione principale"
            className="hidden md:flex items-center gap-5 lg:gap-7 text-xs tracking-wide text-white/70"
          >
            <a
              href="/#cose"
              onClick={(e) => {
                e.preventDefault();
                navigate('#cose');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-full px-2 py-1"
            >
              Cos'è
            </a>
            <a
              href="/#perche"
              onClick={(e) => {
                e.preventDefault();
                navigate('#perche');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-full px-2 py-1"
            >
              Perché
            </a>
            <a
              href="/#provalo-adesso"
              onClick={(e) => {
                e.preventDefault();
                navigate('#provalo-adesso');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-full px-2 py-1"
            >
              Provalo
            </a>
            <a
              href="/#prossimi"
              onClick={(e) => {
                e.preventDefault();
                navigate('#prossimi');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-full px-2 py-1"
            >
              Prossimi loop
            </a>
            <a
              href="/#chi-siamo"
              onClick={(e) => {
                e.preventDefault();
                navigate('#chi-siamo');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-full px-2 py-1"
            >
              Chi siamo
            </a>
            <a
              href="/#contatti"
              onClick={(e) => {
                e.preventDefault();
                navigate('#contatti');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-full px-2 py-1"
            >
              Contatti
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href="/#lista"
              onClick={(e) => {
                e.preventDefault();
                navigate('#lista');
              }}
              className="text-xs font-medium px-5 py-2 rounded-full border border-white/70 text-white hover:bg-white hover:text-black transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              Lista d'attesa
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white/80 hover:text-white rounded-full border border-white/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? 'Chiudi menu' : 'Apri menu di navigazione'
            }
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menu mobile"
            className="md:hidden bg-[#07090d] border-b border-white/10 px-6 py-6 flex flex-col gap-4 text-sm tracking-wide"
          >
            <a
              href="/#cose"
              onClick={(e) => {
                e.preventDefault();
                navigate('#cose');
              }}
              className="text-white/80 hover:text-white py-1"
            >
              Cos'è
            </a>
            <a
              href="/#perche"
              onClick={(e) => {
                e.preventDefault();
                navigate('#perche');
              }}
              className="text-white/80 hover:text-white py-1"
            >
              Perché
            </a>
            <a
              href="/#provalo-adesso"
              onClick={(e) => {
                e.preventDefault();
                navigate('#provalo-adesso');
              }}
              className="text-white/80 hover:text-white py-1"
            >
              Provalo
            </a>
            <a
              href="/#prossimi"
              onClick={(e) => {
                e.preventDefault();
                navigate('#prossimi');
              }}
              className="text-white/80 hover:text-white py-1"
            >
              Prossimi loop
            </a>
            <a
              href="/#chi-siamo"
              onClick={(e) => {
                e.preventDefault();
                navigate('#chi-siamo');
              }}
              className="text-white/80 hover:text-white py-1"
            >
              Chi siamo
            </a>
            <a
              href="/#contatti"
              onClick={(e) => {
                e.preventDefault();
                navigate('#contatti');
              }}
              className="text-white/80 hover:text-white py-1"
            >
              Contatti
            </a>
            <a
              href="/#lista"
              onClick={(e) => {
                e.preventDefault();
                navigate('#lista');
              }}
              className="inline-block text-center mt-2 px-6 py-3 rounded-full border border-white text-white hover:bg-white hover:text-black transition-all"
            >
              Lista d'attesa
            </a>
          </nav>
        )}
      </header>

      {currentRoute !== '/' ? (
        <LegalPage route={currentRoute} onNavigate={navigate} />
      ) : (
        <>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative pt-16 pb-24 md:pt-28 md:pb-36 px-5 sm:px-8"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <div className="w-[88%] sm:w-[70%] md:w-[50vw] max-w-2xl mx-auto mb-10">
            <svg
              viewBox="0 0 500 156"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto overflow-visible select-none"
              role="img"
              aria-label="LO/OP, longevity optimized"
            >
              <defs>
                <filter
                  id="spark-filter"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                  filterUnits="userSpaceOnUse"
                >
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.09"
                    numOctaves={2}
                    result="noise"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale={SPARK_CONFIG.jitterScale}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result="jittered"
                  />
                  <feGaussianBlur
                    in="jittered"
                    stdDeviation={SPARK_CONFIG.glowStdDeviation}
                    result="blurred"
                  />
                  <feFlood
                    floodColor={SPARK_CONFIG.glowColor}
                    floodOpacity={SPARK_CONFIG.glowOpacity}
                    result="glowFlood"
                  />
                  <feComposite
                    in="glowFlood"
                    in2="blurred"
                    operator="in"
                    result="coloredGlow"
                  />
                  <feMerge>
                    <feMergeNode in="coloredGlow" />
                    <feMergeNode in="jittered" />
                  </feMerge>
                </filter>
              </defs>
              <g
                stroke="#FFFFFF"
                strokeWidth={SPARK_CONFIG.baseStrokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.95"
              >
                <path d={pathL} />
                <path d={pathFirstO} />
                <path d={pathSlashHero} strokeWidth="1.8" />
                <path d={pathSecondO} />
                <path d={pathP} />
              </g>
              {!prefersReducedMotion && (
                <g
                  stroke={SPARK_CONFIG.sparkColor}
                  strokeWidth={SPARK_CONFIG.sparkStrokeWidth}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#spark-filter)"
                  fill="none"
                >
                  <path
                    d={pathL}
                    strokeDasharray="16 110"
                    className="spark-stream-a"
                  />
                  <path
                    d={pathFirstO}
                    strokeDasharray="24 180"
                    className="spark-stream-b"
                  />
                  <path
                    d={pathSlashHero}
                    strokeDasharray="18 130"
                    className="spark-stream-c"
                  />
                  <path
                    d={pathSecondO}
                    strokeDasharray="24 180"
                    className="spark-stream-a"
                  />
                  <path
                    d={pathP}
                    strokeDasharray="20 160"
                    className="spark-stream-b"
                  />
                  {arcActive && arcPath && (
                    <path
                      d={arcPath}
                      stroke={SPARK_CONFIG.sparkColor}
                      strokeWidth={SPARK_CONFIG.sparkStrokeWidth + 0.4}
                      className="spark-arc-active"
                    />
                  )}
                </g>
              )}
              <text
                x="226"
                y="132"
                textAnchor="end"
                className="select-none font-title"
                fill="#E2E8F0"
                fontSize="20"
                fontWeight="300"
                letterSpacing="0.03em"
                style={{ fontFamily: "'Comfortaa', sans-serif" }}
              >
                Longevity
              </text>
              <text
                x="260"
                y="132"
                textAnchor="start"
                className="select-none font-title"
                fill="#E2E8F0"
                fontSize="20"
                fontWeight="300"
                letterSpacing="0.03em"
                style={{ fontFamily: "'Comfortaa', sans-serif" }}
              >
                Optimized
              </text>
            </svg>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white mb-4 max-w-2xl text-balance">
            Break the loop. Play the long game.
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mb-10 leading-relaxed font-normal">
            Il tuo cervello funziona in pilota automatico. LO/OP ti insegna a
            riprendere i comandi, con abitudini e respirazione per aggiungere
            anni buoni alla tua vita.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full max-w-xl">
            <a
              href="#lista"
              onClick={(e) => {
                e.preventDefault();
                navigate('#lista');
              }}
              className="px-8 py-3.5 bg-white text-black font-medium text-sm tracking-wide rounded-full border-2 border-white hover:bg-transparent hover:text-white transition-all duration-200 text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              Entra in lista d'attesa
            </a>
            <a
              href="/LO%20OP%20%C2%B7%20Brochure.pdf"
              download="LO OP · Brochure.pdf"
              className="px-8 py-3.5 bg-transparent text-white font-medium text-sm tracking-wide rounded-full border border-white/35 hover:border-white hover:bg-white/5 transition-all duration-200 text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              Scarica la brochure
            </a>
          </div>
        </div>
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep" />
      </div>

      {/* Automatismo Quote Section */}
      <section className="py-20 md:py-28 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white mb-6 font-title text-balance leading-tight">
              Sai già cosa fare per tenerti in salute. Ma non riesci ad essere
              costante.
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-white/80 leading-relaxed font-normal">
              Noi ti diamo gli strumenti per riprendere il controllo delle tue
              routine.
            </p>
          </div>
        </div>
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep" />
      </div>

      {/* Cos'è Section */}
      <section id="cose" className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 flex flex-col items-center justify-center text-center">
            <h2 className="sr-only">Cos'è LO/OP</h2>
            <div
              className="font-title text-2xl sm:text-3xl md:text-4xl font-normal text-white/90 tracking-tight mb-3 select-none"
              style={{ fontFamily: "'Comfortaa', sans-serif" }}
            >
              Cos'è
            </div>
            <div
              className="w-[180px] sm:w-[220px] md:w-[250px] max-w-xs mx-auto"
              aria-hidden="true"
            >
              <svg
                viewBox="109 6 280 96"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto overflow-visible select-none"
                role="img"
                aria-label="LO/OP"
              >
                <defs>
                  <filter
                    id="spark-filter-title"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                    filterUnits="userSpaceOnUse"
                  >
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.09"
                      numOctaves={2}
                      result="noise"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="noise"
                      scale={SPARK_CONFIG.jitterScale}
                      xChannelSelector="R"
                      yChannelSelector="G"
                      result="jittered"
                    />
                    <feGaussianBlur
                      in="jittered"
                      stdDeviation={SPARK_CONFIG.glowStdDeviation}
                      result="blurred"
                    />
                    <feFlood
                      floodColor={SPARK_CONFIG.glowColor}
                      floodOpacity={SPARK_CONFIG.glowOpacity}
                      result="glowFlood"
                    />
                    <feComposite
                      in="glowFlood"
                      in2="blurred"
                      operator="in"
                      result="coloredGlow"
                    />
                    <feMerge>
                      <feMergeNode in="coloredGlow" />
                      <feMergeNode in="jittered" />
                    </feMerge>
                  </filter>
                </defs>
                <g
                  stroke="#FFFFFF"
                  strokeWidth="2.0"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.95"
                >
                  <path d={pathL} />
                  <path d={pathFirstO} />
                  <path d={pathSlashTitle} strokeWidth="1.8" />
                  <path d={pathSecondO} />
                  <path d={pathP} />
                </g>
                {!prefersReducedMotion && (
                  <g
                    stroke={SPARK_CONFIG.sparkColor}
                    strokeWidth="2.0"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#spark-filter-title)"
                    fill="none"
                  >
                    <path
                      d={pathL}
                      strokeDasharray="16 110"
                      className="spark-stream-a"
                    />
                    <path
                      d={pathFirstO}
                      strokeDasharray="24 180"
                      className="spark-stream-b"
                    />
                    <path
                      d={pathSlashTitle}
                      strokeDasharray="16 110"
                      className="spark-stream-c"
                    />
                    <path
                      d={pathSecondO}
                      strokeDasharray="24 180"
                      className="spark-stream-a"
                    />
                    <path
                      d={pathP}
                      strokeDasharray="20 160"
                      className="spark-stream-b"
                    />
                  </g>
                )}
              </svg>
            </div>
          </div>

          <div className="relative overflow-hidden bg-[#090d14]/85 border border-white/20 synaptic-callout rounded-2xl p-6 sm:p-8 mb-8 text-center max-w-3xl mx-auto shadow-xl">
            <div className="absolute top-0 left-0 right-0 h-[2px] card-specular-edge" />
            <div className="absolute inset-0 pointer-events-none opacity-25">
              <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent line-sheen-sweep" />
            </div>
            <p className="font-title text-lg sm:text-xl md:text-2xl font-semibold text-white tracking-tight leading-relaxed text-balance relative z-10">
              Due approcci scientifici, un solo obiettivo: la tua salute e la
              tua longevità
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="text-base sm:text-lg text-white/80 leading-relaxed font-normal text-center md:text-left">
              <p>
                LO/OP è un workshop di behaviour change e respirazione. Capisci
                come funziona un'abitudine, dove intervenire per eliminarla o
                sostituirla e capisci come regolare il tuo sistema nervoso
                allenando il respiro. Teoria, dati ed esercizi pratici, con un
                piano da portare a casa.
              </p>
            </div>

            <div className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#090c10] border border-white/15 shadow-lg">
              <img
                src={PHOTO_CONVEGNO_VALE_GABRI}
                alt="Valentina Palazzo e Gabriele Papparella durante l'intervento al convegno in Fondazione Friuli"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_55%] group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep-delayed" />
      </div>

      {/* Perché Section */}
      <section id="perche" className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white mb-4">
              Perché abitudini e respiro
            </h2>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed font-normal max-w-3xl">
              Respirare è l'azione automatica più frequente che facciamo ogni
              giorno, e lo facciamo tutti (si spera). Usiamo il respiro come
              base per capire il funzionamento del nostro pilota automatico e
              applicare metodi di behaviour change che possano scalare su altri
              comportamenti da modificare: camminare di più, mangiare più sano,
              dormire meglio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative group overflow-hidden bg-[#090c10]/75 border border-white/10 hover:border-white/25 rounded-2xl p-7 flex flex-col items-center text-center justify-center transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
              <h3 className="text-lg font-semibold text-white mb-3 text-center">
                I tuoi goal
              </h3>
              <p className="text-sm text-white/70 leading-relaxed font-normal text-center">
                Hai degli obiettivi che vorresti raggiungere, ma è difficile
                uscire dall'automatismo e ricordarsi di lavorarci ogni giorno
              </p>
            </div>

            <div className="relative group overflow-hidden bg-[#090c10]/75 border border-white/10 hover:border-white/25 rounded-2xl p-7 flex flex-col items-center text-center justify-center transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
              <h3 className="text-lg font-semibold text-white mb-3 text-center">
                Il respiro
              </h3>
              <p className="text-sm text-white/70 leading-relaxed font-normal text-center">
                Respirare è automatico, ma è l'unica funzione automatica che
                possiamo prendere in mano: per questo è il punto d'ingresso per
                cambiare tutto il resto.
              </p>
            </div>

            <div className="relative group overflow-hidden bg-[#090c10]/75 border border-white/10 hover:border-white/25 rounded-2xl p-7 flex flex-col items-center text-center justify-center transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
              <h3 className="text-lg font-semibold text-white mb-3 text-center">
                Le abitudini
              </h3>
              <p className="text-sm text-white/70 leading-relaxed font-normal text-center">
                Non possiamo agire sul risultato: possiamo agire sul
                comportamento che ci porta al risultato.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#090c10] border border-white/10">
              <img
                src={PHOTO_CONVEGNO_ANSIA}
                alt="Convegno in Fondazione Friuli: Gabriele Papparella spiega biochimica del respiro e psicofisiologia davanti alla platea"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#090c10] border border-white/10">
              <img
                src={PHOTO_WORKSHOP_MOVIMENTO}
                alt="Workshop LO/OP: sessione pratica di movimento e respirazione in gruppo"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep" />
      </div>

      {/* Provalo adesso - Breathing Sphere Section */}
      <BreathingSection onNavigate={navigate} />

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep-delayed" />
      </div>

      {/* Le prime edizioni - Social Proof Section */}
      <section
        id="prime-edizioni"
        className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Le prime edizioni
            </h2>
          </div>

          {/* 3 key numbers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mb-12 pb-12 border-b border-white/10">
            <div>
              <div className="font-title tabular-nums text-3xl sm:text-4xl font-bold text-white mb-2">
                40 persone
              </div>
              <p className="text-sm text-white/70 leading-relaxed font-normal">
                al convegno in Fondazione Friuli
              </p>
            </div>
            <div>
              <div className="font-title tabular-nums text-3xl sm:text-4xl font-bold text-white mb-2">
                8 ore
              </div>
              <p className="text-sm text-white/70 leading-relaxed font-normal">
                di workshop in presenza
              </p>
            </div>
            <div>
              <div className="font-title tabular-nums text-3xl sm:text-4xl font-bold text-white mb-2">
                gruppi da 10 partecipanti
              </div>
              <p className="text-sm text-white/70 leading-relaxed font-normal">
                gruppo piccolo, lavoro sul caso reale di ognuno
              </p>
            </div>
          </div>

          {/* 4-photo grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {EDITION_PHOTOS.map((photo, index) => (
              <div
                key={photo.src}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#090c10] border border-white/10"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    photo.objectPosition || 'object-center'
                  } group-hover:scale-[1.03] transition-transform duration-500`}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <span className="sr-only">Edizione LO/OP {index + 1}</span>
              </div>
            ))}
          </div>

          {/* Testimonianze (nascoste finché l'array TESTIMONIALS è vuoto) */}
          {TESTIMONIALS.length > 0 && (
            <div className="mt-14 pt-12 border-t border-white/10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((item, idx) => (
                  <blockquote
                    key={`${item.name}-${idx}`}
                    className="relative overflow-hidden bg-[#090c10]/75 border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5"
                  >
                    <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
                    <p className="text-sm text-white/85 leading-relaxed font-normal">
                      “{item.quote}”
                    </p>
                    <footer className="text-xs text-white/60">
                      <span className="font-semibold text-white">
                        {item.name}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.role}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep" />
      </div>

      {/* Parlano di noi - Press Strip */}
      <section
        id="parlano-di-noi"
        className="scroll-mt-20 py-14 sm:py-16 px-5 sm:px-8 bg-[#080b0f]/60"
      >
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
          <div className="flex flex-col items-center md:items-start gap-3 shrink-0">
            <span className="text-xs font-mono uppercase tracking-widest text-white/55">
              Parlano di noi
            </span>
            <img
              src="/assets/aistudio/Loghi-giornali-1920-_-480-px-12_c858b9a7.webp"
              alt="Messaggero Veneto"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-7 sm:h-9 w-auto object-contain brightness-0 invert opacity-90"
            />
          </div>

          <blockquote className="text-base sm:text-lg md:text-xl text-white/85 leading-relaxed font-normal text-center md:text-left text-balance">
            “Un workshop per «riprogrammare insieme il pilota automatico e
            costruire un piano per i mesi a seguire»”
          </blockquote>
        </div>
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep-delayed" />
      </div>

      {/* Integrated Highlight Ribbon */}
      <section className="w-full ribbon-ambient-blue text-white py-14 sm:py-18 md:py-22 px-5 sm:px-8 relative z-10 overflow-hidden">
        {/* Top border subtle electric edge effect */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge pointer-events-none" />

        {/* Soft central circular blue glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="w-[460px] sm:w-[680px] h-[240px] rounded-full blur-3xl opacity-55"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(140, 190, 238, 0.22) 0%, rgba(56, 98, 152, 0.12) 45%, transparent 75%)',
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="font-title text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-white/95 text-balance leading-snug drop-shadow-[0_2px_18px_rgba(216,236,248,0.18)]">
            I tuoi comportamenti di oggi creano il te di domani
          </p>
        </div>

        {/* Bottom border subtle electric edge effect */}
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] card-specular-edge pointer-events-none" />
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep-delayed" />
      </div>

      {/* I prossimi loop Section */}
      <section
        id="prossimi"
        className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
              I prossimi loop
            </h2>
          </div>

          <div className="relative overflow-hidden bg-[#090c10]/85 border border-white/20 rounded-2xl p-7 sm:p-10 md:p-12 shadow-xl">
            <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/60 mb-4">
              <Calendar className="w-3.5 h-3.5 text-white/75 shrink-0" />
              <span>COMING SOON</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4 font-title text-balance">
              Gennaio 2027 · Milano
            </h3>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed font-normal max-w-2xl mb-8">
              Workshop full day in presenza. Abitudini e respiro, teoria al
              minimo e lavoro pratico sul tuo caso reale. Posti limitati.
            </p>
            <div>
              <a
                href="#lista"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('#lista');
                }}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-black font-medium text-sm tracking-wide border-2 border-white hover:bg-transparent hover:text-white transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                Iscriviti alla lista d'attesa
              </a>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-white/60 mt-5 text-center font-normal">
            Le date escono prima per chi è in lista d'attesa.
          </p>
        </div>
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep" />
      </div>

      {/* Tre modi per entrare nel loop Section */}
      <section id="modi" className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Tre modi per entrare nel loop
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {THREE_WAYS.map((way) => (
              <div
                key={way.title}
                className="relative overflow-hidden bg-[#090c10]/75 border border-white/10 hover:border-white/25 rounded-2xl p-7 flex flex-col justify-start transition-all duration-300"
              >
                <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
                <div className="text-xs font-mono text-white/55 mb-2">
                  {way.mode}
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">
                  {way.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed font-normal">
                  {way.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm text-white/70 mt-8 text-center font-normal">
            Vuoi portare LO/OP nella tua azienda?{' '}
            <a
              href="#contatti"
              onClick={(e) => {
                e.preventDefault();
                navigate('#contatti');
              }}
              className="text-white font-medium underline underline-offset-4 hover:text-white/80 transition-colors"
            >
              Scrivici.
            </a>
          </p>
        </div>
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep-delayed" />
      </div>

      {/* Lista d'attesa Section */}
      <section
        id="lista"
        className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8"
      >
        <div className="max-w-2xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white mb-3">
              Entra nel prossimo loop
            </h2>
            <p className="text-sm sm:text-base text-white/70 font-normal leading-relaxed">
              Le date escono prima per chi è in lista d'attesa. Ti scriviamo
              solo per i prossimi appuntamenti e qualche strumento pratico,
              niente spam.
            </p>
          </div>

          {waitlistStatus === 'success' ? (
            <div className="relative overflow-hidden bg-[#080b0f]/85 border border-white/25 rounded-2xl p-8 sm:p-10 text-center space-y-5">
              <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
              <div className="w-11 h-11 rounded-full border border-white mx-auto flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <p className="text-base sm:text-lg font-medium text-white max-w-md mx-auto leading-relaxed">
                Sei dentro. Ti abbiamo appena scritto: controlla la mail (anche
                in spam).
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleWaitlistSubmit}
              noValidate
              className="relative overflow-hidden bg-[#080b0f]/80 border border-white/15 rounded-2xl p-6 sm:p-8 md:p-10 space-y-6"
            >
              <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />

              <input type="hidden" name="fonte" value={waitlistSource} />
              <input
                type="hidden"
                name="submittedAt"
                value={new Date().toISOString()}
              />

              <div>
                <label
                  htmlFor="waitlist-nome"
                  className="block text-xs text-white/80 mb-2 uppercase tracking-wider font-medium"
                >
                  Nome <span className="text-white/40">*</span>
                </label>
                <input
                  id="waitlist-nome"
                  type="text"
                  autoComplete="name"
                  value={waitlistData.nome}
                  onChange={(e) => {
                    setWaitlistData({ ...waitlistData, nome: e.target.value });
                    if (waitlistErrors.nome) {
                      setWaitlistErrors({ ...waitlistErrors, nome: '' });
                    }
                  }}
                  placeholder="Il tuo nome"
                  className="w-full bg-[#0a0d12] border border-white/20 focus:border-white rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus-visible:outline-none transition-colors"
                />
                {waitlistErrors.nome && (
                  <p className="text-xs text-white/80 mt-1.5">
                    {waitlistErrors.nome}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="waitlist-email"
                  className="block text-xs text-white/80 mb-2 uppercase tracking-wider font-medium"
                >
                  Email <span className="text-white/40">*</span>
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  autoComplete="email"
                  value={waitlistData.email}
                  onChange={(e) => {
                    setWaitlistData({ ...waitlistData, email: e.target.value });
                    if (waitlistErrors.email) {
                      setWaitlistErrors({ ...waitlistErrors, email: '' });
                    }
                  }}
                  placeholder="nome@dominio.it"
                  className="w-full bg-[#0a0d12] border border-white/20 focus:border-white rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus-visible:outline-none transition-colors"
                />
                {waitlistErrors.email && (
                  <p className="text-xs text-white/80 mt-1.5">
                    {waitlistErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="waitlist-whatsapp"
                  className="block text-xs text-white/80 mb-2 uppercase tracking-wider font-medium"
                >
                  WhatsApp <span className="text-white/40">(facoltativo)</span>
                </label>
                <input
                  id="waitlist-whatsapp"
                  type="tel"
                  autoComplete="tel"
                  value={waitlistData.whatsapp}
                  onChange={(e) =>
                    setWaitlistData({
                      ...waitlistData,
                      whatsapp: e.target.value,
                    })
                  }
                  placeholder="+39 3..."
                  className="w-full bg-[#0a0d12] border border-white/20 focus:border-white rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus-visible:outline-none transition-colors"
                />
              </div>

              <fieldset className="space-y-3">
                <legend className="block text-xs text-white/80 mb-2 uppercase tracking-wider font-medium">
                  Cosa ti interessa?
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {WAITLIST_INTERESTS.map((interest) => {
                    const checked = waitlistData.interessi.includes(interest);
                    return (
                      <label
                        key={interest}
                        className={`min-h-[44px] flex items-center gap-3 px-4 py-2.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                          checked
                            ? 'bg-white/10 border-white/50 text-white'
                            : 'bg-[#0a0d12] border-white/15 hover:border-white/35 text-white/80'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleWaitlistInterest(interest)}
                          className="w-4 h-4 accent-white shrink-0 cursor-pointer"
                        />
                        <span className="leading-snug">{interest}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="waitlist-abitudine"
                  className="block text-xs text-white/80 mb-2 uppercase tracking-wider font-medium"
                >
                  Quale abitudine vorresti cambiare?{' '}
                  <span className="text-white/40">(facoltativa)</span>
                </label>
                <textarea
                  id="waitlist-abitudine"
                  rows={3}
                  value={waitlistData.abitudine}
                  onChange={(e) =>
                    setWaitlistData({
                      ...waitlistData,
                      abitudine: e.target.value,
                    })
                  }
                  placeholder="Es. lo smartphone a letto, lo snack delle 16, alzarmi prima…"
                  className="w-full bg-[#0a0d12] border border-white/20 focus:border-white rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus-visible:outline-none transition-colors resize-y"
                />
              </div>

              <div>
                <label className="flex items-start gap-3 text-xs text-white/75 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    checked={waitlistData.consenso}
                    onChange={(e) => {
                      setWaitlistData({
                        ...waitlistData,
                        consenso: e.target.checked,
                      });
                      if (waitlistErrors.consenso) {
                        setWaitlistErrors({ ...waitlistErrors, consenso: '' });
                      }
                    }}
                    className="mt-0.5 w-4 h-4 accent-white shrink-0 cursor-pointer"
                  />
                  <span>
                    Acconsento a ricevere via email (e WhatsApp, se l'ho
                    indicato) le date dei prossimi LO/OP e contenuti collegati.
                    Posso cancellarmi quando voglio.{' '}
                    <span className="text-white/40">*</span>{' '}
                    <a
                      href="/privacy-policy"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('/privacy-policy');
                      }}
                      className="underline underline-offset-2 text-white hover:text-white/80"
                    >
                      Informativa privacy
                    </a>
                    .
                  </span>
                </label>
                {waitlistErrors.consenso && (
                  <p className="text-xs text-white/85 mt-2">
                    {waitlistErrors.consenso}
                  </p>
                )}
              </div>

              {waitlistStatus === 'error' && (
                <div
                  role="alert"
                  className="bg-[#0a0d12] border border-white/30 rounded-xl p-4 text-xs sm:text-sm text-white/85 space-y-2"
                >
                  <p>{waitlistErrorMessage}</p>
                  <p className="text-white/70">
                    Email di riserva:{' '}
                    <a
                      href="mailto:vale.palazzo@gmail.com"
                      className="font-mono text-white underline underline-offset-2 hover:text-white/80"
                    >
                      vale.palazzo@gmail.com
                    </a>
                  </p>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={waitlistStatus === 'submitting'}
                  className="w-full py-3.5 rounded-full bg-white text-black font-semibold text-sm tracking-wide border-2 border-white hover:bg-transparent hover:text-white disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer"
                >
                  {waitlistStatus === 'submitting' ? (
                    <>
                      <LoaderCircle className="w-4 h-4 animate-spin" />
                      <span>Invio in corso...</span>
                    </>
                  ) : (
                    <span>Mettimi in lista</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep" />
      </div>

      {/* Chi siamo Section */}
      <section
        id="chi-siamo"
        className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Chi siamo
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Valentina Palazzo */}
            <div className="relative group overflow-hidden bg-[#080b0f]/80 border border-white/10 hover:border-white/25 rounded-2xl p-6 sm:p-8 flex flex-col transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
              <div className="w-full aspect-[2/3] bg-[#0b0e14] border border-white/15 rounded-xl mb-6 overflow-hidden relative shadow-lg">
                <img
                  src={valImg}
                  alt="Valentina Palazzo - behavioural designer al tavolo di lavoro del workshop"
                  className="w-full h-full object-cover object-bottom group-hover:scale-[1.01] transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = '/asset/Valentina.webp';
                  }}
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Valentina Palazzo
              </h3>
              <p className="text-sm text-white/75 leading-relaxed font-normal">
                Behavioural Designer e CEO. Usa behavioural design e
                gamification per costruire abitudini che reggono.
              </p>
            </div>

            {/* Gabriele Papparella */}
            <div className="relative group overflow-hidden bg-[#080b0f]/80 border border-white/10 hover:border-white/25 rounded-2xl p-6 sm:p-8 flex flex-col transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
              <div className="w-full aspect-[2/3] bg-[#0b0e14] border border-white/15 rounded-xl mb-6 overflow-hidden relative shadow-lg">
                <img
                  src={gabImg}
                  alt="Gabriele Papparella - istruttore avanzato Oxygen Advantage, coach di longevity e breathwork"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.01] transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = '/asset/Gabriele.PNG';
                  }}
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Gabriele Papparella
              </h3>
              <p className="text-sm text-white/75 leading-relaxed font-normal">
                Istruttore avanzato Oxygen Advantage. Coach del respiro,
                Performance & Longevità
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Video & Posts Section (visibile solo se INSTAGRAM_LINKS non è vuoto) */}
      {INSTAGRAM_LINKS.length > 0 && (
        <>
          <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
            <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep" />
          </div>

          <section
            id="instagram"
            className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8"
          >
            <div className="max-w-4xl mx-auto">
              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white mb-3">
                  Video e post da Instagram
                </h2>
                <p className="text-base sm:text-lg text-white/70 font-normal max-w-2xl">
                  Pillole pratiche, esercizi di respirazione e spunti di
                  behaviour change direttamente dai nostri profili.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {INSTAGRAM_LINKS.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative group overflow-hidden bg-[#080b0f]/80 border border-white/10 hover:border-white/30 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  >
                    <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs font-mono text-white/65 min-w-0">
                        <Instagram className="w-3.5 h-3.5 text-white/75 shrink-0" />
                        <span className="truncate">{item.profile}</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>

                    <p className="text-base font-medium text-white/90 group-hover:text-white leading-relaxed">
                      {item.title}
                    </p>

                    <span className="text-xs font-medium text-white/60 group-hover:text-white transition-colors">
                      Apri su Instagram
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep-delayed" />
      </div>

      {/* Brochure Section */}
      <section
        id="brochure"
        className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8"
      >
        <div className="relative overflow-hidden max-w-4xl mx-auto bg-[#080b0f]/80 border border-white/10 rounded-2xl p-8 sm:p-12 text-center">
          <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white mb-8">
            Scarica la brochure del workshop
          </h2>
          <div className="inline-flex flex-col items-center">
            <a
              href="/LO%20OP%20%C2%B7%20Brochure.pdf"
              download="LO OP · Brochure.pdf"
              className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-white text-black font-medium text-sm tracking-wide border-2 border-white hover:bg-transparent hover:text-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              <FileDown className="w-4 h-4" />
              <span>Scarica il PDF</span>
            </a>
          </div>
        </div>
      </section>

      {/* Animated divider */}
      <div className="relative w-full h-[1px] bg-white/10 overflow-hidden">
        <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent line-sheen-sweep" />
      </div>

      {/* Contatti Section */}
      <section
        id="contatti"
        className="scroll-mt-20 py-20 md:py-28 px-5 sm:px-8"
      >
        <div className="max-w-2xl mx-auto">
          <div className="relative overflow-hidden bg-[#080b0f]/80 border border-white/15 rounded-2xl p-8 sm:p-10 text-center space-y-6">
            <div className="absolute top-0 left-0 right-0 h-[1.5px] card-specular-edge" />

            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
                Hai domande? Scrivici
              </h2>
              <p className="text-sm sm:text-base text-white/65 font-normal">
                Per richieste dirette, aziende o dubbi pratici scrivici
                direttamente via email.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href="mailto:vale.palazzo@gmail.com"
                className="font-mono text-sm sm:text-base text-white underline underline-offset-4 hover:text-white/80 transition-colors"
              >
                vale.palazzo@gmail.com
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/25 hover:border-white text-xs text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedEmail ? 'Email copiata' : 'Copia email'}</span>
              </button>
            </div>

            <div className="pt-2">
              <a
                href="#lista"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('#lista');
                }}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm tracking-wide border-2 border-white hover:bg-transparent hover:text-white transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                Oppure iscriviti al LO/OP
              </a>
            </div>
          </div>
        </div>
      </section>
        </>
      )}

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#040608]/90 py-16 px-5 sm:px-8 mt-auto">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <span className="font-title text-base font-bold tracking-wider text-white">
                LO/OP
              </span>
              <p className="font-title text-xs text-white/50 mt-0.5">
                Longevity Optimized
              </p>
            </div>
            <div className="flex items-center gap-6">
              <span className="text-xs text-white/60 tracking-wide font-medium">
                Seguici:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  aria-label="Seguici su Instagram [URL da inserire]"
                  className="p-2.5 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  aria-label="Seguici su LinkedIn [URL da inserire]"
                  className="p-2.5 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  aria-label="Seguici su YouTube [URL da inserire]"
                  className="p-2.5 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="text-xs text-white/50 leading-relaxed max-w-3xl border-l border-white/20 pl-4 py-1">
            <p>
              Contenuti a scopo educativo, non sostituiscono il parere medico.
              Alcune pratiche di respirazione non sono adatte a tutti (es.
              gravidanza, epilessia, problemi cardiovascolari): in caso di dubbi
              chiedi al tuo medico.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-4 border-t border-white/10 font-mono text-xs text-white/50">
            <div>© LO/OP {new Date().getFullYear()}</div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Valentina Palazzo - P.IVA: 13006440013</span>
              <span className="hidden sm:inline opacity-30">·</span>
              <span>Gabriele Papparella - P.IVA: 02982530301</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href="/termini-e-condizioni"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/termini-e-condizioni');
                }}
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                termini e condizioni
              </a>
              <span className="opacity-30" aria-hidden="true">
                ·
              </span>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/privacy-policy');
                }}
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                privacy policy
              </a>
              <span className="opacity-30" aria-hidden="true">
                ·
              </span>
              <a
                href="/cookie-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/cookie-policy');
                }}
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                cookie policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
