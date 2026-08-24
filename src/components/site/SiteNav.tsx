import { motion, useScroll, useTransform } from "motion/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/lifelinex-logo.jpg.asset.json";

const links = [
  { href: "#mission", label: "Mission" },
  { href: "#lifeline", label: "Lifeline" },
  { href: "#how", label: "How it works" },
  { href: "#stories", label: "Field notes" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 120], [0, 18]);
  const bg = useTransform(scrollY, [0, 120], ["rgba(0,0,0,0)", "rgba(9,13,30,0.72)"]);
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      style={{ backdropFilter: useTransform(blur, (b) => `blur(${b}px)`), backgroundColor: bg }}
      className="fixed inset-x-0 top-0 z-50 border-b border-transparent"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <img
            src={logo.url}
            alt="LifeLineX Health Technologies logo"
            width={40}
            height={40}
            className="size-10 rounded-full ring-1 ring-border"
          />
          <span className="font-display text-sm leading-tight font-semibold tracking-tight">
            LifeLineX
            <span className="block text-[11px] font-normal text-muted-foreground">
              Health Technologies Ltd
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
          >
            Partner with us
          </a>
        </div>

        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="glass-panel overflow-hidden md:hidden"
        >
          <div className="flex flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm text-muted-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
