import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export const Route = createFileRoute("/")({
  component: Index,
});

type Perfume = {
  id: string;
  brand: string;
  name: string;
  bigTitle: string;
  image: string;
  glow: string; // hex
  notes: string[];
  price: number; // USD
  story: string;
  size: string;
  type: string;
};

const PERFUMES: Perfume[] = [
  {
    id: "eros",
    brand: "Versace",
    name: "Eros",
    bigTitle: "EROS",
    image: "/eros.png",
    glow: "#1d4ed8",
    notes: ["Menta", "Manzana Verde", "Haba Tonka"],
    price: 128,
    size: "100 ml",
    type: "Eau de Toilette",
    story:
      "Una oda al deseo. Frescura helada que se funde con maderas hipnóticas, evocando la pasión del dios griego del amor.",
  },
  {
    id: "1million",
    brand: "Paco Rabanne",
    name: "1 Million",
    bigTitle: "1 MILLION",
    image: "/1million.png",
    glow: "#eab308",
    notes: ["Pomelo", "Menta", "Cuero Rubí"],
    price: 115,
    size: "100 ml",
    type: "Eau de Toilette",
    story:
      "El lingote del éxito. Una explosión cítrica envuelta en cuero opulento para quien lo quiere todo, ahora.",
  },
  {
    id: "goodgirl",
    brand: "Carolina Herrera",
    name: "Good Girl",
    bigTitle: "GOOD GIRL",
    image: "/goodgirl.png",
    glow: "#312e81",
    notes: ["Almendra", "Jazmín", "Cacao"],
    price: 142,
    size: "80 ml",
    type: "Eau de Parfum",
    story:
      "Lo bueno y lo malo, en equilibrio perfecto. Almendra tostada, jazmín nocturno y cacao oscuro: la dualidad hecha aroma.",
  },
  {
    id: "badboy",
    brand: "Carolina Herrera",
    name: "Bad Boy",
    bigTitle: "BAD BOY",
    image: "/badboy.png",
    glow: "#52525b",
    notes: ["Bergamota", "Pimienta", "Cacao Tonka"],
    price: 135,
    size: "150 ml",
    type: "Eau de Toilette",
    story:
      "El rayo que rompe la noche. Especias eléctricas y cacao oscuro para el hombre que abraza su lado salvaje.",
  },
  {
    id: "brightcrystal",
    brand: "Versace",
    name: "Bright Crystal",
    bigTitle: "BRIGHT CRYSTAL",
    image: "/brightcrystal.png",
    glow: "#ec4899",
    notes: ["Yuzu", "Peonía", "Almizcle"],
    price: 118,
    size: "90 ml",
    type: "Eau de Toilette",
    story:
      "Un destello cristalino. Frutas frescas y peonía luminosa envueltas en almizcle aterciopelado: feminidad transparente.",
  },
];

function useMouseParallax(strength = 1) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.5 });
  const y = useSpring(my, { stiffness: 60, damping: 20, mass: 0.5 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mx.set(((e.clientX - cx) / cx) * strength);
      my.set(((e.clientY - cy) / cy) * strength);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mx, my, strength]);

  return { x, y };
}

function Particles({ color }: { color: string }) {
  const dots = Array.from({ length: 28 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const left = (i * 53) % 100;
        const top = (i * 37) % 100;
        const size = 1 + ((i * 7) % 4);
        const dur = 6 + ((i * 3) % 8);
        return (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              backgroundColor: color,
              opacity: 0.5,
              filter: "blur(0.5px)",
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.7, 0.1],
            }}
            transition={{
              duration: dur,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (i % 5) * 0.4,
            }}
          />
        );
      })}
    </div>
  );
}

function PerfumeSection({
  perfume,
  index,
  onAdd,
}: {
  perfume: Perfume;
  index: number;
  onAdd: () => void;
}) {
  const { x: mx, y: my } = useMouseParallax(1);

  // bottle moves opposite to mouse, more strongly
  const bottleX = useTransform(mx, (v) => -v * 30);
  const bottleY = useTransform(my, (v) => -v * 30);
  // background title moves slower, same direction
  const titleX = useTransform(mx, (v) => v * 12);
  const titleY = useTransform(my, (v) => v * 8);
  // glow drifts subtly
  const glowX = useTransform(mx, (v) => -v * 18);
  const glowY = useTransform(my, (v) => -v * 18);

  return (
    <section
      id={perfume.id}
      className="relative h-dvh w-full snap-start overflow-hidden"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Ambient radial glow */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          x: glowX,
          y: glowY,
          background: `radial-gradient(circle, ${perfume.glow} 0%, transparent 70%)`,
          opacity: 0.45,
        }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <Particles color={perfume.glow} />

      {/* Giant background title */}
      <motion.h2
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-serif text-[18vw] font-black leading-none tracking-tighter text-white/[0.06] select-none"
        style={{ x: titleX, y: titleY, fontFamily: "'Playfair Display', serif" }}
      >
        {perfume.bigTitle}
      </motion.h2>

      {/* Brand label top */}
      <div className="absolute left-1/2 top-20 -translate-x-1/2 text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-white/40">{perfume.brand}</p>
        <p className="mt-2 text-[9px] uppercase tracking-[0.4em] text-white/25">
          {String(index + 1).padStart(2, "0")} / {String(PERFUMES.length).padStart(2, "0")}
        </p>
      </div>

      {/* Bottle with levitation + parallax + scroll scale */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
        style={{ x: bottleX, y: bottleY }}
      >
        <motion.img
          src={perfume.image}
          alt={`${perfume.brand} ${perfume.name}`}
          width={500}
          height={750}
          loading={index === 0 ? "eager" : "lazy"}
          className="h-[70vh] w-auto select-none object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.8)]"
          draggable={false}
          animate={{ y: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Notes (left) */}
      <div className="absolute bottom-32 left-8 z-20 max-w-xs md:left-16 md:bottom-24">
        <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-white/40">Notas</p>
        <ul className="space-y-1.5">
          {perfume.notes.map((n) => (
            <li
              key={n}
              className="font-serif text-xl text-white/90 md:text-2xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {n}
            </li>
          ))}
        </ul>
      </div>

      {/* Story (right) */}
      <div className="absolute right-8 top-1/2 z-20 hidden max-w-[260px] -translate-y-1/2 md:right-16 md:block">
        <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-white/40">Historia</p>
        <p
          className="text-sm leading-relaxed text-white/60"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {perfume.story}
        </p>
      </div>

      {/* Glassmorphism floating CTA */}
      <div className="absolute bottom-10 left-1/2 z-30 w-[calc(100%-2rem)] -translate-x-1/2 md:w-max">
        <div className="flex items-center justify-between gap-3 rounded-full border border-white/10 bg-white/5 p-1.5 pl-6 backdrop-blur-lg">
          <div className="text-left">
            <p className="text-[9px] uppercase tracking-[0.1em] text-white/40 md:tracking-[0.3em]">
              {perfume.type} · {perfume.size}
            </p>
            <p
              className="font-serif text-2xl text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              ${perfume.price}
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onAdd}
            className="shrink-0 whitespace-nowrap rounded-full bg-white px-5 py-4 text-xs font-medium uppercase tracking-[0.1em] md:px-7 md:tracking-[0.25em] text-black transition-colors hover:bg-white/90"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Añadir al carrito
          </motion.button>
        </div>
      </div>

      {/* Bottom vignette */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}

function Intro() {
  return (
    <section
      className="relative flex h-dvh w-full snap-start flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#050505" }}
    >
      <Particles color="#ffffff" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        <p className="mb-6 text-[10px] uppercase tracking-[0.6em] text-white/40">
          Maison Olfactive
        </p>
        <h1
          className="font-serif text-6xl font-light leading-[0.95] text-white md:text-8xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          El arte de
          <br />
          <em className="font-normal italic text-white/80">desear</em>
        </h1>
        <p
          className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-white/50"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Cinco fragancias. Cinco universos. Una experiencia inmersiva diseñada para los sentidos.
        </p>
      </motion.div>
      <motion.div
        animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 z-10 text-[10px] uppercase tracking-[0.4em] text-white/40"
      >
        Desliza ↓
      </motion.div>
    </section>
  );
}

function CartSheet({
  cart,
  onRemove,
}: {
  cart: Record<string, number>;
  onRemove: (id: string) => void;
}) {
  const items = PERFUMES.filter((p) => cart[p.id]);
  const count = items.reduce((n, p) => n + cart[p.id], 0);
  const total = items.reduce((n, p) => n + cart[p.id] * p.price, 0);

  return (
    <Sheet>
      <SheetTrigger className="text-[10px] uppercase tracking-[0.35em] text-white/60 transition-colors hover:text-white">
        Carrito ({count})
      </SheetTrigger>
      <SheetContent className="border-white/10 text-white">
        <SheetTitle className="text-white">Tu carrito</SheetTitle>
        <SheetDescription className="mt-2 text-white/60">
          {count === 0 ? "Aún no has añadido ninguna fragancia." : `Total: $${total}`}
        </SheetDescription>
        <ul className="mt-8 space-y-5">
          {items.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-4 text-sm">
              <span>
                {p.name} × {cart[p.id]}
                <span className="block text-white/50">${cart[p.id] * p.price}</span>
              </span>
              <button
                onClick={() => onRemove(p.id)}
                aria-label={`Quitar ${p.name}`}
                className="text-xs text-white/60 underline transition-colors hover:text-white"
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}

function Index() {
  const [active, setActive] = useState(0);
  // shortcut: cart lives in memory and is lost on reload, persist it when there is a checkout
  const [cart, setCart] = useState<Record<string, number>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollTop / el.clientHeight);
      setActive(idx);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative" style={{ backgroundColor: "#050505" }}>
      {/* Fixed top nav */}
      <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-8 py-6 md:px-12">
        <div
          className="font-serif text-lg tracking-wide text-white"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Maison<span className="text-white/40">.</span>
        </div>
        <nav className="hidden gap-10 text-[10px] uppercase tracking-[0.35em] text-white/60 md:flex">
          <a href="#eros" className="transition-colors hover:text-white">
            Colección
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Historia
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Contacto
          </a>
        </nav>
        <CartSheet cart={cart} onRemove={(id) => setCart((c) => ({ ...c, [id]: 0 }))} />
      </header>

      {/* Side dot indicator */}
      <div className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {[{ id: "intro" }, ...PERFUMES].map((_, i) => (
          <div
            key={i}
            className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
              active === i ? "scale-150 bg-white" : "bg-white/25"
            }`}
          />
        ))}
      </div>

      {/* Active perfume label, swapping smoothly */}
      <div className="fixed bottom-6 left-8 z-40 md:left-12">
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5 }}
            className="text-[10px] uppercase tracking-[0.4em] text-white/40"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {active === 0
              ? "Introducción"
              : `${PERFUMES[active - 1]?.brand ?? ""} — ${PERFUMES[active - 1]?.name ?? ""}`}
          </motion.p>
        </AnimatePresence>
      </div>

      <div
        ref={containerRef}
        className="h-dvh snap-y snap-mandatory overflow-y-scroll scroll-smooth"
        style={{ scrollbarWidth: "none" }}
      >
        <Intro />
        {PERFUMES.map((p, i) => (
          <PerfumeSection
            key={p.id}
            perfume={p}
            index={i}
            onAdd={() => setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }))}
          />
        ))}
      </div>
    </div>
  );
}
