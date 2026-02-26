"use client";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });

export default function Home() {
  return (
    <main className="bg-ember-dark text-ember-cream">
      <Navbar />
      <section className="relative h-screen">
        <Hero3D />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-10">
          <p className="text-ember-accent text-sm tracking-[0.3em] uppercase mb-4">Artisan Coffee</p>
          <h1 className="font-heading text-5xl md:text-7xl leading-tight">
            Crafted with<br /><span className="text-ember-accent">Passion</span>
          </h1>
          <p className="mt-6 text-gray-400 max-w-lg text-lg">
            From single-origin beans to your perfect cup — every sip tells a story.
          </p>
          <button className="pointer-events-auto mt-8 px-8 py-3 bg-ember-accent text-ember-dark font-bold rounded-full hover:bg-ember-rust hover:text-white transition-colors">
            Explore Menu
          </button>
        </div>
      </section>

      <section id="menu" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl text-center text-ember-accent mb-16">Our Specialties</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { title: "Ethiopian Yirgacheffe", desc: "Bright citrus notes with a floral finish. Light roast.", price: "$5.50" },
            { title: "Colombian Supremo", desc: "Rich caramel body with nutty undertones. Medium roast.", price: "$4.80" },
            { title: "Ember Signature Blend", desc: "Our house blend — smoky, chocolatey, unforgettable.", price: "$5.00" },
          ].map((f) => (
            <div key={f.title} className="bg-ember-brown/30 border border-ember-accent/15 rounded-2xl p-8 hover:border-ember-accent/40 transition-colors">
              <h3 className="font-heading text-xl text-ember-cream mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{f.desc}</p>
              <span className="text-ember-accent font-bold text-lg">{f.price}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="story" className="py-24 px-6 bg-ember-brown/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-ember-accent mb-8">Our Story</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Born in a small Portland garage, Ember Brew started with one mission: make coffee that matters. 
            We source directly from farmers, roast in small batches, and brew with care. Every cup is a conversation between the bean and the barista.
          </p>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-ember-accent mb-6">Visit Us</h2>
        <p className="text-gray-400 mb-8">42 Roast Lane, Portland, OR 97201</p>
        <button className="px-10 py-4 bg-ember-accent text-ember-dark font-bold rounded-full text-lg hover:bg-ember-rust hover:text-white transition-colors">
          Get Directions
        </button>
      </section>

      <Footer />
    </main>
  );
}
