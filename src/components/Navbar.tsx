"use client";
import { useState } from "react";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Locations", href: "#locations" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-ember-dark/90 backdrop-blur-md border-b border-ember-accent/20">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-heading text-2xl text-ember-accent">Ember Brew</a>
        <div className="hidden md:flex gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-ember-cream/60 hover:text-ember-accent transition-colors">{l.label}</a>
          ))}
        </div>
        <button className="hidden md:block px-5 py-2 text-sm font-semibold bg-ember-accent text-ember-dark rounded-full hover:bg-ember-rust transition-colors">
          Order Now
        </button>
        <button className="md:hidden text-ember-accent" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-ember-dark/95 border-t border-ember-accent/10 px-6 py-4 space-y-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="block text-ember-cream/60 hover:text-ember-accent" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
      )}
    </nav>
  );
}
