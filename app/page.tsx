"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CalendarDays,
  Clock,
  GlassWater,
  Heart,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Quote,
  Sparkles,
  Star,
  Truck,
  Utensils,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";

const phoneDisplay = "(703) 321-6255";
const phoneHref = "tel:+17033216255";
const address = "984 Edwards Ferry Rd NE, Leesburg, VA 20176";
const directionsHref =
  "https://www.google.com/maps/search/?api=1&query=984%20Edwards%20Ferry%20Rd%20NE%2C%20Leesburg%2C%20VA%2020176";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#reviews" },
  { label: "Catering", href: "#catering" },
  { label: "Hours", href: "#hours" },
  { label: "Location", href: "#location" },
];

const quickChips = ["Birria Tacos", "Catering", "Open Evenings", "Leesburg, VA"];

const menuCategories = [
  {
    title: "Tacos",
    image: "/images/birria-tacos-placeholder.png",
    alt: "Birria tacos with consome, onions, cilantro, and lime",
    span: "lg:col-span-7",
    items: [
      "Carnitas",
      "Pastor",
      "Asada",
      "Steak and Cheese",
      "Lengua",
      "Chorizo",
      "Tripa",
      "Birria",
      "Mixed",
    ],
  },
  {
    title: "Quesadillas",
    image: "/images/birria-tacos-placeholder.png",
    alt: "Fresh Mexican food plate with warm tortillas and salsa",
    span: "lg:col-span-5",
    items: [
      "Carnitas",
      "Pastor",
      "Lengua",
      "Asada",
      "Chorizo",
      "Tripa",
      "Mixed",
    ],
  },
  {
    title: "Tortas",
    image: "/images/torta-placeholder.png",
    alt: "Mexican torta with avocado, tomato, lettuce, and seasoned meat",
    span: "lg:col-span-7",
    items: [
      "Torta Mexicana",
      "Carnitas",
      "Pastor",
      "Lengua",
      "Asada",
      "Chorizo",
      "Tripa",
      "Mixed",
    ],
  },
  {
    title: "Drinks",
    image: "/images/drinks-placeholder.png",
    alt: "Mexican drinks including coffee, chocolate caliente, atole, soda, and water",
    span: "lg:col-span-5",
    items: ["Soda", "Water", "Café", "Chocolate Caliente", "Atole"],
  },
];

const reviews = [
  "Best birria tacos around. The staff was super friendly and fast. Prices were fair for the portion sizes. Definitely a hidden gem.",
  "Tacos were delicious. Simple and authentic.",
  "We hired J Tacos to cater our wedding and our guests couldn’t stop talking about how amazing the food was.",
];

const hours = [
  ["Monday", "5–9 PM"],
  ["Tuesday", "5–9:30 PM"],
  ["Wednesday", "5–9 PM"],
  ["Thursday", "5–9 PM"],
  ["Friday", "5–9 PM"],
  ["Saturday", "5–9 PM"],
  ["Sunday", "5:30–9 PM"],
];

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function JLogo() {
  return (
    <a href="#home" className="focus-ring flex min-w-0 items-center gap-3 rounded-md">
      <span className="relative block h-12 w-28 shrink-0 sm:h-16 sm:w-40">
        <Image
          src="/images/jtacos-logo.png"
          alt="J Tacos logo"
          fill
          sizes="(max-width: 640px) 112px, 160px"
          className="object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.28)]"
          priority
        />
      </span>
    </a>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  className,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "cream" | "dark" | "green" | "outline";
  icon?: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  const shouldReduce = Boolean(useReducedMotion());

  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      whileHover={shouldReduce ? undefined : { y: -3 }}
      whileTap={shouldReduce ? undefined : { scale: 0.98 }}
      className={classNames(
        "focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-black shadow-[0_12px_24px_rgba(33,23,20,0.16)] transition-colors md:text-base",
        variant === "primary" && "cta-primary",
        variant === "cream" && "cta-cream",
        variant === "dark" &&
          "cta-dark border border-[#fff4df]/35",
        variant === "green" && "cta-green",
        variant === "outline" && "cta-outline border border-[#211714]/30 shadow-none",
        className,
      )}
    >
      {icon}
      <span>{children}</span>
    </motion.a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={classNames(
        "mx-auto max-w-4xl",
        align === "center" ? "text-center" : "text-left",
      )}
    >
      {eyebrow ? (
        <p className="mb-4 inline-flex items-center gap-2 rounded-md bg-[#2f6f46]/10 px-3 py-2 text-sm font-bold text-[#2f6f46]">
          <Sparkles size={16} aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl leading-[0.95] text-[#211714] sm:text-5xl md:text-6xl lg:text-7xl">
        {title}
      </h2>
      {copy ? (
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[#735747]">{copy}</p>
      ) : null}
    </div>
  );
}

function PhotoFrame({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const shouldReduce = Boolean(useReducedMotion());

  return (
    <motion.figure
      whileHover={shouldReduce ? undefined : { y: -8, rotate: 0 }}
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
      className={classNames(
        "group relative overflow-hidden rounded-lg border-[10px] border-[#fff4df] bg-[#fff4df] shadow-[0_22px_55px_rgba(33,23,20,0.32)]",
        className,
      )}
    >
      <div className="relative h-full min-h-56 overflow-hidden rounded-md">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 90vw, 42vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211714]/35 via-transparent to-transparent" />
      </div>
    </motion.figure>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduce = Boolean(useReducedMotion());

  const reveal = (index = 0) => ({
    initial: false,
    whileInView: shouldReduce ? { opacity: 1, y: 0 } : { opacity: [0, 1], y: [30, 0] },
    viewport: { once: true, amount: 0.18 },
    transition: {
      duration: shouldReduce ? 0 : 0.58,
      delay: shouldReduce ? 0 : index * 0.08,
      ease: "easeOut" as const,
    },
  });

  const heroEntrance = (delay = 0) => ({
    initial: false,
    animate: shouldReduce ? { opacity: 1, y: 0 } : { opacity: [0, 1], y: [28, 0] },
    transition: {
      duration: shouldReduce ? 0 : 0.72,
      delay: shouldReduce ? 0 : delay,
      ease: "easeOut" as const,
    },
  });

  return (
    <MotionConfig reducedMotion="user">
      <main id="home" className="w-full max-w-full overflow-x-hidden bg-[#fff4df]">
        <a
          href="#main-content"
          className="focus-ring fixed left-4 top-4 z-50 -translate-y-24 rounded-md bg-[#f4b63f] px-4 py-3 font-bold text-[#211714] transition-transform focus-visible:translate-y-0"
        >
          Skip to content
        </a>

        <header className="sticky top-0 z-40 border-b border-[#f4b63f]/35 bg-[#211714]/95 backdrop-blur">
          <nav
            aria-label="Primary navigation"
            className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
          >
            <JLogo />

            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-link focus-ring rounded-md px-3 py-2 text-sm font-bold transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden md:block">
              <ButtonLink href={phoneHref} variant="primary" icon={<Phone size={18} />}>
                Call Now
              </ButtonLink>
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
              className="mobile-menu-button focus-ring relative z-10 ml-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#fff4df]/25 bg-[#9f1f16] md:hidden"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>

          <AnimatePresence>
            {mobileOpen ? (
              <motion.div
                initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: shouldReduce ? 0 : 0.22 }}
                className="border-t border-[#fff4df]/10 bg-[#211714] px-4 pb-5 md:hidden"
              >
                <div className="mx-auto grid max-w-7xl gap-2 pt-3">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="focus-ring rounded-md px-3 py-3 font-bold text-[#fff4df] hover:bg-[#fff4df]/10"
                    >
                      {link.label}
                    </a>
                  ))}
                  <ButtonLink
                    href={phoneHref}
                    variant="primary"
                    icon={<Phone size={18} />}
                    className="mt-2 w-full"
                  >
                    Call Now
                  </ButtonLink>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </header>

        <section className="paper-texture torn-edge relative overflow-hidden bg-[#9f1f16] text-[#fff4df]">
          <div className="absolute inset-y-0 right-0 hidden w-[45%] bg-[#f4b63f] lg:block" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(244,182,63,0.14),transparent_42%),linear-gradient(180deg,rgba(33,23,20,0.18),transparent_58%)]" />

          <div
            id="main-content"
            className="relative mx-auto grid min-h-[calc(100dvh-5rem)] w-full max-w-7xl min-w-0 items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.02fr_0.98fr] lg:px-8"
          >
            <div className="min-w-0 max-w-[calc(100vw-2rem)] md:max-w-5xl">
              <motion.div
                {...heroEntrance(0)}
                className="mb-7 inline-flex items-center gap-2 rounded-md border border-[#f4b63f]/55 bg-[#211714]/45 px-4 py-2 font-black text-[#f4b63f] shadow-[0_16px_32px_rgba(33,23,20,0.18)]"
              >
                <Star size={18} fill="currentColor" aria-hidden="true" />
                <span>4.6★ Local Favorite</span>
              </motion.div>

              <motion.h1
                {...heroEntrance(0.08)}
                className="font-display max-w-full text-[2.35rem] leading-[0.93] text-[#fff4df] sm:text-6xl md:text-7xl lg:text-8xl"
              >
                <span className="block">Authentic</span>
                <span className="block">Tacos & Tortas</span>
                <span className="block text-[#f4b63f]">in Leesburg</span>
              </motion.h1>

              <motion.p
                {...heroEntrance(0.16)}
                className="mt-7 w-full max-w-[calc(100vw-2rem)] text-lg leading-8 text-[#fff4df]/88 md:max-w-2xl md:text-xl"
              >
                Fresh tacos, quesadillas, tortas, birria, and Mexican favorites
                served right here in Leesburg, VA.
              </motion.p>

              <motion.div
                {...heroEntrance(0.24)}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              >
                <ButtonLink href={phoneHref} variant="primary" icon={<Phone size={19} />}>
                  Call Now
                </ButtonLink>
                <ButtonLink
                  href={directionsHref}
                  external
                  variant="dark"
                  icon={<MapPin size={19} />}
                >
                  Get Directions
                </ButtonLink>
                <ButtonLink href="#menu" variant="cream" icon={<Utensils size={19} />}>
                  View Menu
                </ButtonLink>
              </motion.div>

              <motion.ul
                {...heroEntrance(0.32)}
                aria-label="Quick restaurant highlights"
                className="mt-8 grid w-full max-w-[calc(100vw-2rem)] grid-cols-2 gap-3 sm:flex sm:max-w-2xl sm:flex-wrap"
              >
                {quickChips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-md border border-[#fff4df]/25 bg-[#211714]/24 px-3 py-2 text-center text-xs font-bold text-[#fff4df]/92 sm:text-sm"
                  >
                    {chip}
                  </li>
                ))}
              </motion.ul>
            </div>

            <motion.div
              {...heroEntrance(0.18)}
              className="relative min-h-[31rem] w-full max-w-[calc(100vw-2rem)] overflow-hidden lg:min-h-[40rem] lg:max-w-none lg:overflow-visible"
              aria-label="J Tacos food and truck photo collage"
            >
              <PhotoFrame
                src="/images/birria-tacos-placeholder.png"
                alt="Birria tacos with consome, onion, cilantro, and lime"
                priority
                className="absolute left-0 top-10 h-72 w-[76%] rotate-[-4deg] sm:h-96 lg:left-2 lg:top-16"
              />
              <PhotoFrame
                src="/images/torta-placeholder.png"
                alt="Mexican torta with avocado, tomato, lettuce, and seasoned meat"
                className="absolute right-0 top-0 h-56 w-[52%] rotate-[5deg] sm:h-72"
              />
              <PhotoFrame
                src="/images/jtacos-truck.png"
                alt="J Tacos truck with the restaurant logo on the side"
                className="absolute bottom-0 right-4 h-56 w-[66%] rotate-[3deg] sm:h-72"
              />
              <div className="absolute bottom-6 left-3 rounded-md bg-[#2f6f46] px-4 py-3 text-sm font-black text-[#fff4df] shadow-[0_16px_34px_rgba(33,23,20,0.22)]">
                Truck, tacos, tortas, and catering
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="paper-texture relative scroll-mt-24 px-4 py-24 sm:px-6 md:py-32 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <motion.div {...reveal(0)}>
              <SectionHeading
                eyebrow="Fresh, local, familiar"
                title="A Leesburg taco spot with real neighborhood energy."
                copy="J Tacos is a local Leesburg taco spot serving fresh tacos, tortas, quesadillas, birria, and Mexican favorites with fast service and fair prices."
              />
            </motion.div>

            <motion.div {...reveal(1)} className="grid gap-5">
              <motion.figure
                whileHover={shouldReduce ? undefined : { y: -6 }}
                className="group relative min-h-[21rem] overflow-hidden rounded-lg border-[10px] border-[#fff9ed] bg-[#211714] shadow-[0_22px_55px_rgba(115,87,71,0.18)] md:min-h-[28rem]"
              >
                <Image
                  src="/images/jtacos-truck.png"
                  alt="J Tacos truck with logo, menu board, and taco signage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211714]/64 via-transparent to-transparent" />
                <figcaption className="absolute bottom-4 left-4 right-4 rounded-md bg-[#211714]/82 p-4 text-[#fff4df]">
                  <span className="flex items-center gap-2 text-sm font-black text-[#f4b63f]">
                    <Truck size={18} aria-hidden="true" />
                    J Tacos on the move
                  </span>
                  <p className="mt-2 text-sm leading-6 text-[#fff4df]/84">
                    A warm local presence for quick meals, catering, and events around Leesburg.
                  </p>
                </figcaption>
              </motion.figure>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    icon: <Heart size={24} />,
                    title: "Hidden gem",
                    copy: "Customers describe J Tacos as a hidden gem in Leesburg.",
                  },
                  {
                    icon: <Utensils size={24} />,
                    title: "Birria praise",
                    copy: "The birria tacos come up again and again in local reviews.",
                  },
                  {
                    icon: <CalendarDays size={24} />,
                    title: "Catering ready",
                    copy: "Friendly staff and catering make it a fit for parties and weddings.",
                  },
                ].map((item) => (
                  <article key={item.title} className="rounded-md bg-[#fff9ed] p-5 shadow-[0_16px_34px_rgba(115,87,71,0.1)]">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#2f6f46] text-[#fff4df]">
                      {item.icon}
                    </div>
                    <h3 className="font-display text-2xl text-[#9f1f16]">{item.title}</h3>
                    <p className="mt-3 leading-7 text-[#735747]">{item.copy}</p>
                  </article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="menu" className="paper-texture relative scroll-mt-24 bg-[#f8e8ca] px-4 py-24 sm:px-6 md:py-36 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div {...reveal(0)}>
              <SectionHeading
                align="center"
                eyebrow="No prices listed here"
                title="The posted J Tacos menu, made easy to scan."
                copy="Choose from tacos, quesadillas, tortas, and drinks. The real menu board keeps the J Tacos personality front and center, with every item repeated below for easy reading."
              />
            </motion.div>

            <div className="mt-14 grid gap-6 lg:grid-cols-[0.78fr_1fr] lg:items-center">
              <motion.figure
                {...reveal(1)}
                whileHover={shouldReduce ? undefined : { y: -6 }}
                className="relative mx-auto w-full max-w-xl overflow-hidden rounded-lg border-[10px] border-[#211714] bg-[#211714] shadow-[0_24px_60px_rgba(115,87,71,0.2)]"
              >
                <div className="relative aspect-[4/5] bg-[#111]">
                  <Image
                    src="/images/jtacos-menu-board.png"
                    alt="J Tacos posted menu showing tacos, quesadillas, tortas, and drinks"
                    fill
                    sizes="(max-width: 1024px) 92vw, 38vw"
                    className="object-contain"
                  />
                </div>
              </motion.figure>

              <motion.article
                {...reveal(2)}
                className="rounded-lg bg-[#fff4df] p-6 shadow-[0_20px_45px_rgba(115,87,71,0.14)] md:p-8"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-md bg-[#9f1f16] text-[#fff4df]">
                  <Utensils size={28} aria-hidden="true" />
                </div>
                <h3 className="font-display text-4xl leading-none text-[#211714] md:text-5xl">
                  Tacos, quesadillas, tortas, and drinks.
                </h3>
                <p className="mt-5 max-w-xl text-lg leading-8 text-[#735747]">
                  The menu image brings in the actual J Tacos personality. Every item below stays readable without adding prices or ordering claims.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {["Tacos", "Quesadillas", "Tortas", "Drinks"].map((item) => (
                    <a
                      key={item}
                      href="#menu-list"
                      className="focus-ring rounded-md border border-[#9f1f16]/22 bg-[#f8e8ca] px-4 py-3 text-center text-sm font-black text-[#9f1f16] transition-colors hover:bg-[#f4b63f] hover:text-[#211714]"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </motion.article>
            </div>

            <div id="menu-list" className="mt-8 grid scroll-mt-24 grid-flow-dense grid-cols-1 gap-5 lg:grid-cols-12">
              {menuCategories.map((category, index) => (
                <motion.article
                  key={category.title}
                  {...reveal(index + 3)}
                  whileHover={shouldReduce ? undefined : { y: -6 }}
                  className={classNames(
                    "group overflow-hidden rounded-lg border border-[#9f1f16]/18 bg-[#fff4df] shadow-[0_20px_45px_rgba(115,87,71,0.14)]",
                    category.span,
                  )}
                >
                  <div className="grid min-h-full md:grid-cols-[1.05fr_0.95fr]">
                    <div className="flex flex-col p-6 md:p-8">
                      <div className="mb-6 inline-flex w-fit items-center gap-3 rounded-md bg-[#9f1f16] px-4 py-3 text-[#fff4df]">
                        {category.title === "Drinks" ? (
                          <GlassWater size={22} aria-hidden="true" />
                        ) : (
                          <Utensils size={22} aria-hidden="true" />
                        )}
                        <h3 className="font-display text-4xl">{category.title}</h3>
                      </div>
                      <ul className="grid gap-0">
                        {category.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center justify-between border-b border-dashed border-[#735747]/28 py-3 text-lg font-bold text-[#211714]"
                          >
                            <span>{item}</span>
                            <span className="h-2 w-2 rounded-sm bg-[#2f6f46]" aria-hidden="true" />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="relative min-h-72 overflow-hidden md:min-h-full">
                      <Image
                        src={category.image}
                        alt={category.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 36vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#211714]/28 via-transparent to-transparent" />
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="paper-texture relative scroll-mt-24 px-4 py-24 sm:px-6 md:py-36 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div {...reveal(0)}>
              <SectionHeading
                title="What Leesburg customers are saying"
                copy="The praise is simple: birria people remember, quick service, friendly staff, fair prices, and catering guests talk about after the event."
              />
            </motion.div>

            <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-start">
              {reviews.map((review, index) => (
                <motion.article
                  key={review}
                  {...reveal(index + 1)}
                  whileHover={shouldReduce ? undefined : { y: -7 }}
                  className={classNames(
                    "rounded-lg bg-[#fff9ed] p-7 shadow-[0_18px_42px_rgba(115,87,71,0.13)]",
                    index === 1 && "lg:mt-10",
                    index === 2 && "lg:mt-4",
                  )}
                >
                  <Quote className="text-[#2f6f46]" size={38} aria-hidden="true" />
                  <p className="mt-6 text-xl font-semibold leading-9 text-[#211714]">
                    “{review}”
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="catering"
          className="paper-texture relative scroll-mt-24 overflow-hidden bg-[#9f1f16] px-4 py-24 text-[#fff4df] sm:px-6 md:py-32 lg:px-8"
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(244,182,63,0.16),transparent_42%),linear-gradient(180deg,rgba(33,23,20,0.22),transparent_70%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <motion.div {...reveal(0)} className="max-w-2xl">
              <p className="mb-4 inline-flex items-center gap-2 rounded-md bg-[#f4b63f] px-3 py-2 text-sm font-black text-[#211714]">
                <CalendarDays size={16} aria-hidden="true" />
                Parties, events, weddings
              </p>
              <h2 className="font-display text-4xl leading-[0.93] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                Catering for Events, Parties & Weddings
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#fff4df]/88 md:text-xl">
                Bring J Tacos to your next event with fresh tacos, tortas,
                quesadillas, and authentic Mexican favorites.
              </p>
              <div className="mt-8">
                <ButtonLink
                  href={phoneHref}
                  variant="primary"
                  icon={<Phone size={19} />}
                >
                  Call for Catering
                </ButtonLink>
              </div>
            </motion.div>

            <motion.figure
              {...reveal(1)}
              whileHover={shouldReduce ? undefined : { scale: 1.015 }}
              className="group relative min-h-[28rem] overflow-hidden rounded-lg border-[10px] border-[#fff4df] shadow-[0_24px_60px_rgba(33,23,20,0.34)] md:min-h-[36rem]"
            >
              <Image
                src="/images/jtacos-truck.png"
                alt="J Tacos truck ready for local events and catering"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211714]/72 via-[#211714]/8 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 max-w-md rounded-md bg-[#fff4df] p-3 text-[#211714] shadow-[0_18px_38px_rgba(33,23,20,0.24)] sm:left-auto sm:w-[55%]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <Image
                    src="/images/catering-placeholder.png"
                    alt="Catering trays with meats, tortillas, salsa, limes, beans, and rice"
                    fill
                    sizes="(max-width: 640px) 84vw, 28vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-sm font-black text-[#9f1f16]">
                  Fresh trays for groups, parties, and weddings.
                </p>
              </div>
            </motion.figure>
          </div>
        </section>

        <section
          id="hours"
          className="zigzag-top paper-texture relative scroll-mt-24 bg-[#fff4df] px-4 py-24 sm:px-6 md:py-36 lg:px-8"
        >
          <div id="location" className="mx-auto max-w-7xl scroll-mt-24">
            <motion.div {...reveal(0)}>
              <SectionHeading
                align="center"
                title="Find J Tacos in Leesburg"
                copy="Stop by on Edwards Ferry Road NE or call ahead for tacos, tortas, quesadillas, birria, and catering."
              />
            </motion.div>

            <div className="mt-14 grid gap-5 lg:grid-cols-[0.85fr_1fr_1.1fr]">
              <motion.article
                {...reveal(1)}
                className="rounded-lg border border-[#2f6f46]/28 bg-[#fff9ed] p-6 shadow-[0_18px_42px_rgba(115,87,71,0.12)]"
              >
                <div className="mb-5 flex items-center gap-3 text-[#2f6f46]">
                  <Clock size={24} aria-hidden="true" />
                  <h3 className="font-display text-4xl">Hours</h3>
                </div>
                <dl className="grid gap-0">
                  {hours.map(([day, time]) => (
                    <div
                      key={day}
                      className="grid grid-cols-[1fr_auto] border-b border-dashed border-[#735747]/26 py-3 last:border-b-0"
                    >
                      <dt className="font-bold text-[#211714]">{day}</dt>
                      <dd className="font-black text-[#2f6f46]">{time}</dd>
                    </div>
                  ))}
                </dl>
              </motion.article>

              <motion.article
                {...reveal(2)}
                className="rounded-lg border border-[#9f1f16]/18 bg-[#fff9ed] p-6 shadow-[0_18px_42px_rgba(115,87,71,0.12)]"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="relative h-14 w-24 shrink-0">
                    <Image
                      src="/images/jtacos-logo.png"
                      alt="J Tacos logo"
                      fill
                      sizes="96px"
                      className="object-contain"
                    />
                  </span>
                  <h3 className="font-display text-4xl text-[#211714]">Tacos</h3>
                </div>
                <div className="space-y-5 text-lg font-bold text-[#211714]">
                  <p className="flex gap-3">
                    <MapPin className="mt-1 shrink-0 text-[#2f6f46]" size={22} aria-hidden="true" />
                    <span>{address}</span>
                  </p>
                  <p className="flex gap-3">
                    <Phone className="mt-1 shrink-0 text-[#2f6f46]" size={22} aria-hidden="true" />
                    <span>{phoneDisplay}</span>
                  </p>
                </div>
                <div className="mt-8 grid gap-3">
                  <ButtonLink
                    href={directionsHref}
                    external
                    variant="green"
                    icon={<Navigation size={18} />}
                    className="w-full"
                  >
                    Get Directions
                  </ButtonLink>
                  <ButtonLink
                    href={phoneHref}
                    variant="primary"
                    icon={<Phone size={18} />}
                    className="w-full"
                  >
                    Call {phoneDisplay}
                  </ButtonLink>
                </div>
              </motion.article>

              <motion.figure
                {...reveal(3)}
                className="relative aspect-[393/403] overflow-hidden rounded-lg border border-[#2f6f46]/28 bg-[#f6ead2] shadow-[0_18px_42px_rgba(115,87,71,0.12)] lg:aspect-auto lg:min-h-full"
              >
                <Image
                  src="/images/jtacos-map.png"
                  alt="Map showing J Tacos on Edwards Ferry Road NE"
                  fill
                  sizes="(max-width: 1024px) 100vw, 34vw"
                  className="object-cover"
                />
                <figcaption className="absolute left-4 top-4 max-w-[calc(100%-2rem)] rounded-md bg-[#211714]/88 px-4 py-3 text-[#fff4df] shadow-[0_16px_32px_rgba(33,23,20,0.2)] backdrop-blur-sm">
                  <span className="flex items-start gap-2 text-sm font-black leading-5">
                    <MapPin className="mt-0.5 shrink-0 text-[#f4b63f]" size={17} aria-hidden="true" />
                    <span>
                      984 Edwards Ferry Rd NE
                      <span className="block text-[#fff4df]/82">Leesburg, VA 20176</span>
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </section>

        <section className="paper-texture relative overflow-hidden bg-[#9f1f16] px-4 py-20 text-center text-[#fff4df] sm:px-6 md:py-28 lg:px-8">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(244,182,63,0.18),transparent_44%),linear-gradient(180deg,rgba(47,111,70,0.18),transparent_72%)]" />
          <motion.div {...reveal(0)} className="relative mx-auto max-w-4xl">
            <h2 className="font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              Craving tacos tonight?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#fff4df]/86 md:text-xl">
              Stop by J Tacos in Leesburg or call ahead for tacos, tortas,
              quesadillas, and catering.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={phoneHref} variant="primary" icon={<Phone size={19} />}>
                Call Now
              </ButtonLink>
              <ButtonLink
                href={directionsHref}
                external
                variant="green"
                icon={<MapPin size={19} />}
              >
                Get Directions
              </ButtonLink>
            </div>
          </motion.div>
        </section>

        <footer className="bg-[#211714] px-4 pb-28 pt-10 text-[#fff4df] sm:px-6 md:py-10 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <JLogo />
            <div className="grid gap-2 text-sm text-[#fff4df]/75 md:text-right">
              <p>{address}</p>
              <a className="focus-ring rounded-md hover:text-[#f4b63f]" href={phoneHref}>
                {phoneDisplay}
              </a>
            </div>
          </div>
        </footer>

        <motion.a
          href={phoneHref}
          aria-label="Call J Tacos"
          animate={
            shouldReduce
              ? { scale: 1 }
              : {
                  scale: [1, 1.035, 1],
                  boxShadow: [
                    "0 14px 32px rgba(33, 23, 20, 0.26)",
                    "0 18px 44px rgba(244, 182, 63, 0.38)",
                    "0 14px 32px rgba(33, 23, 20, 0.26)",
                  ],
                }
          }
          transition={{
            duration: 2.8,
            repeat: shouldReduce ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="focus-ring fixed bottom-4 left-4 right-4 z-50 flex min-h-14 items-center justify-center gap-2 rounded-lg bg-[#f4b63f] px-5 py-4 font-black text-[#211714] md:hidden"
        >
          <Phone size={20} aria-hidden="true" />
          <span>Call J Tacos</span>
        </motion.a>
      </main>
    </MotionConfig>
  );
}
