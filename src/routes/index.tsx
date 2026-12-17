import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PenLine,
  Scissors,
  Video,
  X,
} from "lucide-react";

import portrait from "@/assets/media/foto.jpg.asset.json";
import { VideoCard } from "@/components/video-card";
import { VideoDialog } from "@/components/video-dialog";
import {
  editedVideos,
  featuredVideos,
  whatsappUrl,
  type PortfolioVideo,
} from "@/lib/portfolio-data";

const heroImage =
  "https://ffba5845-f9be-4959-afe2-b77cdc0ff6ed.frame.claudeusercontent.com/_f/1797526122-3bcf/media/foto.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jacinta Geishauser — Creadora de contenido UGC" },
      {
        name: "description",
        content:
          "Guion, grabación y edición de videos UGC para marcas. Conocé el portfolio de Jacinta Geishauser, creadora de contenido en Buenos Aires.",
      },
      { property: "og:title", content: "Jacinta Geishauser — Portfolio UGC" },
      {
        property: "og:description",
        content: "Contenido que hace que tu marca se sienta como una recomendación real.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: PortfolioPage,
});

const navigation = [
  { label: "UGC", href: "#ugc" },
  { label: "Cómo trabajo", href: "#como-trabajo" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Edición", href: "#edicion" },
];

const processSteps = [
  {
    number: "01",
    title: "Guion",
    description:
      "Pienso el gancho y la historia a partir de tu producto y de lo que necesitás comunicar.",
    icon: PenLine,
  },
  {
    number: "02",
    title: "Grabación",
    description:
      "Me pongo frente a cámara y muestro el producto en uso, en casa o en el lugar que pida la idea.",
    icon: Video,
  },
  {
    number: "03",
    title: "Edición",
    description:
      "Corto, subtitulo y ajusto el ritmo. Te entrego el video listo para publicar o pautar.",
    icon: Scissors,
  },
];

function PortfolioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<PortfolioVideo | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => setIsClient(true), []);

  const openPresentation = () => setSelectedVideo(featuredVideos[0] ?? null);

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <span data-testid="portfolio-ready" className="hidden" aria-hidden="true">
        {isClient ? "Portfolio listo" : null}
      </span>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>

      <header className="sticky top-0 z-40 border-b border-navy/10 bg-cream/95 backdrop-blur-xl">
        <div className="site-container flex h-[76px] items-center justify-between gap-6">
          <a href="#inicio" className="font-serif text-[30px] italic leading-none text-wine" aria-label="Jacinta Geishauser, inicio">
            Jacinta<span className="text-navy">.</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contacto" className="button-primary hidden sm:inline-flex">
            Contacto <ArrowUpRight className="size-4" />
          </a>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-navy/20 text-navy lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {menuOpen ? (
          <nav id="mobile-navigation" className="border-t border-navy/10 bg-cream px-6 py-6 lg:hidden" aria-label="Navegación móvil">
            <div className="mx-auto flex max-w-2xl flex-col">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="border-b border-navy/10 py-4 font-serif text-3xl text-navy"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a href="#contacto" className="button-primary mt-6 self-start" onClick={() => setMenuOpen(false)}>
                Hablemos <ArrowRight className="size-4" />
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="contenido">
        <section id="inicio" className="relative scroll-mt-24 overflow-hidden">
          <div className="pointer-events-none absolute -right-32 top-12 size-[480px] rounded-full border border-wine/10" aria-hidden="true" />
          <div className="site-container grid items-center gap-14 py-16 lg:grid-cols-[1.08fr_.92fr] lg:gap-20 lg:py-24">
            <div className="relative z-10 animate-hero-copy">
              <p className="eyebrow flex items-center gap-2">
                <MapPin className="size-3.5" /> Creadora de contenido UGC · Buenos Aires
              </p>
              <h1 className="mt-6 font-serif text-[clamp(4.25rem,9.4vw,8.75rem)] font-medium leading-[0.78] tracking-[-0.045em] text-wine">
                Jacinta
                <em className="mt-[0.16em] block font-normal text-navy">Geishauser</em>
              </h1>
              <p className="mt-9 max-w-[34rem] text-[17px] leading-relaxed text-navy/75 sm:text-lg">
                Escribo el guion, me pongo frente a cámara y edito cada video para que tu marca se vea como la recomienda una clienta real.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#ugc" className="button-primary">
                  Ver mis videos <ArrowRight className="size-4" />
                </a>
                <button type="button" onClick={openPresentation} className="button-secondary">
                  Mi presentación <span className="text-lg leading-none" aria-hidden="true">▶</span>
                </button>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">
                <span>Guion</span><span className="size-1 rounded-full bg-wine" />
                <span>Cámara</span><span className="size-1 rounded-full bg-wine" />
                <span>Edición</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[460px] animate-hero-image lg:mr-3">
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[240px] rounded-b-[24px] border border-wine" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-t-[240px] rounded-b-[24px] bg-navy shadow-portrait">
                <img
                  src={portrait.url}
                  alt="Jacinta Geishauser sonriendo en una biblioteca con luz cálida"
                  className="aspect-[4/5] w-full object-cover"
                  fetchPriority="high"
                />
              </div>
              <div className="absolute -bottom-5 left-3 max-w-[230px] rounded-2xl bg-navy p-5 text-cream shadow-xl sm:-left-7 sm:bottom-10">
                <p className="font-serif text-[25px] italic leading-none text-sky">Verano 2027</p>
                <p className="mt-2 text-xs leading-relaxed text-cream/85">Contenido en Bayahibe y Punta del Este</p>
              </div>
              <p className="absolute -right-8 top-1/2 hidden rotate-90 text-[10px] font-bold uppercase tracking-[0.35em] text-wine/60 xl:block">
                UGC · Storytelling
              </p>
            </div>
          </div>
        </section>

        <div className="border-y border-navy/10 bg-paper">
          <div className="site-container flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-[11px] font-bold uppercase tracking-[0.2em] text-navy/65">
            <span>Ideas que conectan</span><span className="text-wine" aria-hidden="true">✳</span>
            <span>Historias reales</span><span className="text-wine" aria-hidden="true">✳</span>
            <span>Videos listos para publicar</span>
          </div>
        </div>

        <section id="ugc" className="scroll-mt-20 bg-navy py-20 text-cream sm:py-28">
          <div className="site-container grid items-center gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="eyebrow text-sky">Presentación</p>
              <h2 className="section-title mt-5 text-cream">
                Hola, soy <em className="text-sky">Jacinta.</em>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-cream/70">
                Me involucro en cada etapa para que el resultado tenga una sola mirada: estratégica, natural y pensada para redes.
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-cream/70">
                Así trabajo, contado por mí. Y así se ve cuando una marca confía en el proceso.
              </p>
              <button type="button" onClick={openPresentation} className="mt-8 inline-flex items-center gap-3 border-b border-sky/50 pb-2 text-sm font-semibold text-sky transition-colors hover:border-sky hover:text-cream">
                Mirar presentación <ArrowUpRight className="size-4" />
              </button>
            </div>
            <div className="mx-auto grid w-full max-w-[590px] grid-cols-2 gap-4 sm:gap-6">
              {featuredVideos.map((video, index) => (
                <div key={video.id} className={index === 1 ? "translate-y-8 sm:translate-y-12" : ""}>
                  <VideoCard video={video} onSelect={setSelectedVideo} featured />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="como-trabajo" className="scroll-mt-20 py-20 sm:py-28">
          <div className="site-container">
            <div className="grid gap-6 lg:grid-cols-[.65fr_1.35fr] lg:items-end">
              <p className="eyebrow">Cómo trabajo</p>
              <h2 className="section-title max-w-4xl text-navy">
                Del brief al video listo, <em className="text-wine">sin que tengas que coordinar a nadie más.</em>
              </h2>
            </div>
            <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-7">
              {processSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <article key={step.number} className="border-t border-navy/25 pt-6">
                    <div className="flex items-start justify-between">
                      <span className="font-serif text-5xl italic text-wine/35">{step.number}</span>
                      <span className="grid size-12 place-items-center rounded-full bg-wine text-cream">
                        <Icon className="size-5" strokeWidth={1.5} />
                      </span>
                    </div>
                    <h3 className="mt-8 font-serif text-4xl text-navy">{step.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-navy/65">{step.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="relative mt-16 overflow-hidden rounded-[28px] bg-wine px-7 py-10 text-cream sm:px-12 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
              <span className="pointer-events-none absolute -right-8 -top-24 font-serif text-[280px] italic leading-none text-cream/5" aria-hidden="true">J</span>
              <div className="relative max-w-2xl">
                <h3 className="font-serif text-4xl leading-tight sm:text-5xl">El primer video lo hago <em className="text-sky">sin costo.</em></h3>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">
                  Estoy sumando marcas a mi portfolio: probá cómo trabajo antes de decidir.
                </p>
              </div>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button-light relative mt-8 shrink-0 lg:mt-0">
                Quiero mi video <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </section>

        <section id="sobre-mi" className="scroll-mt-20 bg-sky/40 py-20 sm:py-28">
          <div className="site-container grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
            <div>
              <p className="eyebrow">Sobre mí</p>
              <h2 className="section-title mt-5 text-navy">
                Comunicadora de formación, <em className="text-wine">creadora por oficio.</em>
              </h2>
              <div className="mt-10 grid grid-cols-2 gap-5">
                <div className="border-l border-wine/40 pl-5">
                  <p className="font-serif text-6xl leading-none text-wine">+15</p>
                  <p className="mt-2 max-w-40 text-xs leading-relaxed text-navy/65">marcas con las que trabajé en contenido</p>
                </div>
                <div className="border-l border-wine/40 pl-5">
                  <p className="font-serif text-6xl leading-none text-wine">3 en 1</p>
                  <p className="mt-2 max-w-40 text-xs leading-relaxed text-navy/65">guion, cámara y edición a mi cargo</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center lg:pt-12">
              <p className="font-serif text-[27px] leading-[1.25] text-navy sm:text-[32px]">
                “Me formé para comunicar. Hoy uso esa experiencia para que cada guion suene a una conversación.”
              </p>
              <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-navy/70">
                <p>
                  Soy licenciada en Ciencias de la Comunicación por la UBA, con orientación en Publicidad. En la radio y en la tele aprendí a escuchar y a repreguntar; hoy uso esa experiencia para escribir guiones que suenan a conversación.
                </p>
                <p>
                  Hace años que grabo y edito contenido para marcas de distintos rubros: tecnología, turismo, eventos e interiores. Ahora pongo la cara para que tu producto llegue como lo cuenta alguien que lo usa.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-2">
                {["Tecnología", "Turismo", "Eventos", "Interiores"].map((topic) => (
                  <span key={topic} className="rounded-full border border-navy/20 px-4 py-2 text-xs font-semibold text-navy/70">{topic}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="edicion" className="scroll-mt-20 bg-paper py-20 sm:py-28">
          <div className="site-container">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">También edito</p>
                <h2 className="section-title mt-5 text-navy">Videos que edité <em className="text-wine">para marcas.</em></h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-navy/60">
                Además de ponerme frente a cámara, edito piezas de marca grabadas por sus equipos.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-14">
              {editedVideos.map((video) => (
                <VideoCard key={video.id} video={video} onSelect={setSelectedVideo} />
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="scroll-mt-20 bg-navy py-20 text-cream sm:py-28">
          <div className="site-container">
            <div className="mx-auto max-w-5xl text-center">
              <p className="eyebrow justify-center text-sky">¿Trabajamos juntas?</p>
              <h2 className="mt-6 font-serif text-[clamp(3.4rem,7.5vw,7rem)] leading-[.9] tracking-[-0.035em]">
                Hagamos el primer video para <em className="text-sky">tu marca.</em>
              </h2>
              <p className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-cream/65">
                Contame qué querés comunicar y vemos cómo convertirlo en un video que se sienta auténtico.
              </p>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button-light mt-9">
                Empezar por WhatsApp <ArrowUpRight className="size-4" />
              </a>
            </div>

            <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-cream/15 bg-cream/15 md:grid-cols-3">
              <a href="https://www.instagram.com/jasgeishauser/" target="_blank" rel="noreferrer" className="contact-card">
                <Instagram className="size-5 text-sky" strokeWidth={1.5} />
                <span><span className="contact-label">Instagram</span><span className="contact-value">@jasgeishauser</span></span>
                <ArrowUpRight className="ml-auto size-4 text-cream/45" />
              </a>
              <a href="https://wa.me/5491138325687" target="_blank" rel="noreferrer" className="contact-card">
                <MessageCircle className="size-5 text-sky" strokeWidth={1.5} />
                <span><span className="contact-label">WhatsApp</span><span className="contact-value">+54 9 11 3832-5687</span></span>
                <ArrowUpRight className="ml-auto size-4 text-cream/45" />
              </a>
              <a href="mailto:jacintageishauser@gmail.com" className="contact-card">
                <Mail className="size-5 text-sky" strokeWidth={1.5} />
                <span className="min-w-0"><span className="contact-label">Mail</span><span className="contact-value break-all">jacintageishauser@gmail.com</span></span>
                <ArrowUpRight className="ml-auto size-4 shrink-0 text-cream/45" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy text-cream/50">
        <div className="site-container flex flex-col gap-3 border-t border-cream/10 py-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2027 Jacinta Geishauser</p>
          <p>Guion · Grabación · Edición</p>
          <a href="#inicio" className="inline-flex items-center gap-2 text-cream/75 transition-colors hover:text-sky">Volver arriba ↑</a>
        </div>
      </footer>

      <VideoDialog video={selectedVideo} onClose={() => setSelectedVideo(null)} />
    </div>
  );
}
