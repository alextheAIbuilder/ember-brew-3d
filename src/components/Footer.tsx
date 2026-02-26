export default function Footer() {
  return (
    <footer className="bg-ember-dark border-t border-ember-accent/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-heading text-lg text-ember-accent mb-4">Ember Brew</h3>
            <p className="text-sm text-gray-500">Handcrafted coffee, made with passion since 2018.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ember-cream mb-3">Hours</h4>
            <p className="text-sm text-gray-500">Mon–Fri: 6am – 8pm<br/>Sat–Sun: 7am – 9pm</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ember-cream mb-3">Contact</h4>
            <p className="text-sm text-gray-500">hello@emberbrew.co<br/>42 Roast Lane, Portland, OR</p>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 text-center text-xs text-gray-600">
          © 2025 Ember Brew. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
