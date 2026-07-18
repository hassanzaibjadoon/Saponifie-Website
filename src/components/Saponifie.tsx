import { useEffect, useMemo, useState } from "react";
import { Menu, X, Check } from "lucide-react";

const ADMIN_WHATSAPP = "923001234567"; // Replace with real number

type Option = { id: string; name: string; price: number; desc: string };

const BASES: Option[] = [
  {
    id: "goat",
    name: "Goat's Milk",
    price: 600,
    desc: "Creamy, nourishing. Perfect for sensitive skin.",
  },
  {
    id: "glycerin",
    name: "Transparent Glycerin",
    price: 550,
    desc: "Crystal-clear, moisturizing. Ideal for all skin types.",
  },
  { id: "shea", name: "Shea Butter", price: 700, desc: "Rich, luxurious. Best for dry skin." },
];
const SCENTS: Option[] = [
  { id: "lavender", name: "Lavender", price: 100, desc: "Calming & relaxing aromatherapy" },
  { id: "sandalwood", name: "Sandalwood", price: 120, desc: "Warm, woody, luxurious" },
  { id: "citrus", name: "Citrus", price: 80, desc: "Fresh, energizing, uplifting" },
  {
    id: "unscented",
    name: "Unscented",
    price: 0,
    desc: "Pure & simple, perfect for sensitive noses",
  },
];
const ADDITIVES: Option[] = [
  { id: "charcoal", name: "Activated Charcoal", price: 50, desc: "Exfoliating & detoxifying" },
  { id: "clay", name: "French Pink Clay", price: 60, desc: "Gentle & mineral-rich" },
  { id: "rose", name: "Dried Rose Petals", price: 40, desc: "Aesthetic & calming" },
  { id: "none", name: "None", price: 0, desc: "Classic & pure" },
];

const SOAPS = [
  {
    name: "Charcoal & Mint",
    desc: "Detoxifying & refreshing blend for deep cleansing",
    price: 850,
    emoji: "🖤",
  },
  {
    name: "Honey & Oats",
    desc: "Nourishing & gentle exfoliation for sensitive skin",
    price: 900,
    emoji: "✨",
  },
  {
    name: "Lavender Dream",
    desc: "Calming & aromatherapeutic luxury soap",
    price: 900,
    emoji: "💜",
  },
];

function priceLabel(p: number) {
  return p === 0 ? "Free" : `Rs. ${p}`;
}

export default function Saponifie() {
  const [showBuilder, setShowBuilder] = useState(false);
  const [step, setStep] = useState(1);
  const [base, setBase] = useState<Option>(BASES[0]);
  const [scent, setScent] = useState<Option>(SCENTS[0]);
  const [additive, setAdditive] = useState<Option>(ADDITIVES[3]);
  const [form, setForm] = useState({ name: "", whatsapp: "", address: "" });
  const [errors, setErrors] = useState<{ name?: string; whatsapp?: string; address?: string }>({});
  const [success, setSuccess] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const total = useMemo(() => base.price + scent.price + additive.price, [base, scent, additive]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (showBuilder) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [showBuilder, step]);

  const startBuilder = () => {
    setShowBuilder(true);
    setStep(1);
  };
  const reset = () => {
    setShowBuilder(false);
    setStep(1);
    setBase(BASES[0]);
    setScent(SCENTS[0]);
    setAdditive(ADDITIVES[3]);
    setForm({ name: "", whatsapp: "", address: "" });
    setErrors({});
    setSuccess(false);
  };

  const validate = () => {
    const e: typeof errors = {};
    if (form.name.trim().length < 2) e.name = "Please enter a valid name";
    if (form.whatsapp.replace(/\D/g, "").length < 10)
      e.whatsapp = "Please enter a valid WhatsApp number";
    if (form.address.trim().length < 10) e.address = "Please enter a valid delivery address";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = () => {
    if (!validate()) return;
    const msg = `Hi Saponifié! 👋\n\nI would like to order a custom soap bar.\n\n📦 My Custom Bar:\n• Base Oil: ${base.name}\n• Scent: ${scent.name}\n• Additive: ${additive.name}\n• Total Price: Rs. ${total}\n\n🚚 Delivery Details:\n• Name: ${form.name}\n• WhatsApp: ${form.whatsapp}\n• Address: ${form.address}\n\nLooking forward to my order! ✨`;
    window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
    setSuccess(true);
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Soaps", id: "soaps" },
  ];

  const scrollTo = (id: string) => {
    setNavOpen(false);
    if (showBuilder) setShowBuilder(false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "shadow-md" : ""}`}
        style={{
          backgroundColor: "color-mix(in oklab, var(--background) 92%, transparent)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <button
            onClick={() => scrollTo("home")}
            className="font-serif text-2xl font-bold text-brown tracking-tight"
          >
            Saponifié
          </button>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className="relative text-sm text-brown/80 hover:text-brown transition-colors after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-0 after:bg-gold after:transition-all hover:after:w-full"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={startBuilder}
              className="bg-gold text-brown px-5 py-2.5 rounded-full text-sm font-medium shadow-md hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              Build Your Bar
            </button>
          </nav>
          <button
            className="md:hidden text-brown"
            onClick={() => setNavOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {navOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {navOpen && (
          <div className="md:hidden bg-background border-t border-border animate-fade-in-up">
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  className="text-left text-brown/80 hover:text-brown py-2"
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setNavOpen(false);
                  startBuilder();
                }}
                className="bg-gold text-brown px-5 py-3 rounded-full font-medium"
              >
                Build Your Bar
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="pt-20">
        {!showBuilder ? (
          <>
            {/* HERO */}
            <section
              id="home"
              className="relative overflow-hidden"
              style={{
                minHeight: "90vh",
                background: "linear-gradient(135deg, var(--cream), var(--offwhite))",
              }}
            >
              <div
                className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-40 animate-float"
                style={{ background: "radial-gradient(circle, var(--gold), transparent 70%)" }}
              />
              <div
                className="absolute -bottom-32 -left-20 w-[400px] h-[400px] rounded-full opacity-30 animate-float"
                style={{
                  background: "radial-gradient(circle, var(--gold), transparent 70%)",
                  animationDelay: "2s",
                }}
              />
              <div className="relative max-w-4xl mx-auto px-6 py-32 md:py-40 text-center animate-fade-in-up">
                <h1 className="font-serif text-4xl md:text-7xl font-bold text-brown leading-tight whitespace-pre-line">
                  {"Bespoke Skincare,\nSaponified for You"}
                </h1>
                <p className="mt-6 text-lg md:text-xl text-brown/70 font-light max-w-2xl mx-auto">
                  Handcrafted, Chemical-Free, Personalized to Perfection
                </p>
                <button
                  onClick={startBuilder}
                  className="mt-10 bg-gold text-brown px-10 py-4 rounded-full text-lg font-medium shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all"
                >
                  Build Your Custom Bar
                </button>
              </div>
            </section>

            {/* ABOUT */}
            <section id="about" className="py-24 px-6">
              <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                <div
                  className="relative h-[400px] rounded-3xl overflow-hidden flex items-center justify-center animate-shimmer"
                  style={{ background: "linear-gradient(135deg, var(--gold), var(--cream))" }}
                >
                  <span className="text-[10rem]">🧼</span>
                </div>
                <div>
                  <h2 className="font-serif text-4xl md:text-5xl text-brown mb-6">
                    Why Saponifié?
                  </h2>
                  <p className="text-brown/75 mb-4 leading-relaxed">
                    We believe luxury should be intentional. Every bar is handcrafted using 100%
                    natural base oils, zero synthetic chemicals, and your personalized blend of
                    scent and exfoliants.
                  </p>
                  <p className="text-brown/75 mb-8 leading-relaxed">
                    Whether a gift or a self-care ritual, your custom soap is uniquely yours.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "100% Chemical-Free",
                      "Handcrafted in Small Batches",
                      "Fully Customizable",
                      "Premium Natural Ingredients",
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-3 text-brown">
                        <span className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                          <Check size={14} className="text-gold" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* SOAPS */}
            <section id="soaps" className="py-24 px-6 bg-cream/40">
              <div className="max-w-6xl mx-auto">
                <h2 className="font-serif text-4xl md:text-5xl text-brown text-center mb-16">
                  Signature Blends
                </h2>
                <div className="grid md:grid-cols-3 gap-10">
                  {SOAPS.map((s, i) => (
                    <div
                      key={s.name}
                      className="bg-card rounded-2xl overflow-hidden shadow-md hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 animate-scale-in"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    >
                      <div
                        className="h-52 flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg, var(--gold), var(--cream))" }}
                      >
                        <span className="text-7xl animate-pulse-soft">{s.emoji}</span>
                      </div>
                      <div className="p-6">
                        <h3 className="font-serif text-xl text-brown font-semibold">{s.name}</h3>
                        <p className="text-brown/60 text-sm mt-1">{s.desc}</p>
                        <p className="text-gold text-xl font-bold mt-4">Rs. {s.price}</p>
                        <button
                          onClick={startBuilder}
                          className="mt-4 w-full bg-brown text-white py-3 rounded-lg font-medium hover:bg-gold hover:text-brown transition-colors"
                        >
                          Customize
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          <Builder
            step={step}
            setStep={setStep}
            base={base}
            setBase={setBase}
            scent={scent}
            setScent={setScent}
            additive={additive}
            setAdditive={setAdditive}
            total={total}
            form={form}
            setForm={setForm}
            errors={errors}
            setErrors={setErrors}
            placeOrder={placeOrder}
            onExit={reset}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-brown text-white text-center py-8 px-6">
        <p>© 2024 Saponifié. Handcrafted with love. ✨</p>
        <p className="text-white/70 text-sm mt-2">Questions? Reach us on WhatsApp!</p>
      </footer>

      {/* SUCCESS MODAL */}
      {success && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center px-6 animate-fade-in-up"
          style={{ animationDuration: "0.3s" }}
        >
          <div className="bg-white rounded-3xl p-12 max-w-md w-full text-center animate-fade-in-up">
            <div className="text-7xl text-gold inline-block animate-check-pop">✓</div>
            <h3 className="font-serif text-3xl text-brown mt-4">Order Sent!</h3>
            <p className="text-brown/70 mt-3">
              Your custom soap order has been sent to our WhatsApp. We'll confirm shortly and get
              crafting your perfect bar!
            </p>
            <button
              onClick={reset}
              className="mt-8 bg-gold text-brown px-8 py-3 rounded-full font-medium shadow-lg hover:-translate-y-0.5 transition-all"
            >
              Build Another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function OptionCard({
  opt,
  selected,
  onSelect,
}: {
  opt: Option;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left rounded-xl p-5 border-2 transition-all flex items-center justify-between gap-4 hover:translate-x-2 ${selected ? "border-gold bg-gold/30" : "border-gold/30 bg-gold/10 hover:border-gold"}`}
    >
      <div>
        <p className="font-semibold text-white text-lg">{opt.name}</p>
        <p className="text-white/70 text-sm mt-1">{opt.desc}</p>
      </div>
      <span className="text-gold font-bold whitespace-nowrap">{priceLabel(opt.price)}</span>
    </button>
  );
}

function Builder(props: {
  step: number;
  setStep: (n: number) => void;
  base: Option;
  setBase: (o: Option) => void;
  scent: Option;
  setScent: (o: Option) => void;
  additive: Option;
  setAdditive: (o: Option) => void;
  total: number;
  form: { name: string; whatsapp: string; address: string };
  setForm: (f: { name: string; whatsapp: string; address: string }) => void;
  errors: { name?: string; whatsapp?: string; address?: string };
  setErrors: (e: { name?: string; whatsapp?: string; address?: string }) => void;
  placeOrder: () => void;
  onExit: () => void;
}) {
  const {
    step,
    setStep,
    base,
    setBase,
    scent,
    setScent,
    additive,
    setAdditive,
    total,
    form,
    setForm,
    errors,
    placeOrder,
    onExit,
  } = props;
  const progress = step * 25;

  const inputCls =
    "w-full px-4 py-3 bg-white/10 border-2 border-gold/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-gold focus:bg-white/15 transition-all";
  const labelCls = "block text-gold font-medium mb-2";
  const btnPrimary =
    "bg-gold text-brown px-8 py-3 rounded-full font-medium shadow-lg hover:-translate-y-0.5 transition-all";
  const btnSecondary =
    "border-2 border-white/30 text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-all";

  return (
    <section className="bg-brown text-white min-h-screen px-6 py-16 animate-fade-in-up">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <p className="text-white/60 text-sm">Step {step} of 4</p>
          <button onClick={onExit} className="text-white/60 text-sm hover:text-white">
            ← Exit
          </button>
        </div>
        <div className="h-1 bg-white/20 rounded-full mb-12 overflow-hidden">
          <div
            className="h-full bg-gold transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {step === 1 && (
          <div className="animate-fade-in-up">
            <h2 className="font-serif text-3xl md:text-4xl text-gold mb-2">Select Your Base Oil</h2>
            <p className="text-white/80 mb-8">
              The foundation of your luxe soap. Choose based on your skin type and preferences.
            </p>
            <div className="space-y-4">
              {BASES.map((o) => (
                <OptionCard
                  key={o.id}
                  opt={o}
                  selected={base.id === o.id}
                  onSelect={() => setBase(o)}
                />
              ))}
            </div>
            <div className="flex justify-end mt-10">
              <button onClick={() => setStep(2)} className={btnPrimary}>
                Next
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in-up">
            <h2 className="font-serif text-3xl md:text-4xl text-gold mb-2">
              Select Your Signature Scent
            </h2>
            <p className="text-white/80 mb-8">Pick a fragrance that resonates with you.</p>
            <div className="space-y-4">
              {SCENTS.map((o) => (
                <OptionCard
                  key={o.id}
                  opt={o}
                  selected={scent.id === o.id}
                  onSelect={() => setScent(o)}
                />
              ))}
            </div>
            <div className="flex justify-between mt-10">
              <button onClick={() => setStep(1)} className={btnSecondary}>
                Back
              </button>
              <button onClick={() => setStep(3)} className={btnPrimary}>
                Next
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in-up">
            <h2 className="font-serif text-3xl md:text-4xl text-gold mb-2">
              Add an Exfoliant (Optional)
            </h2>
            <p className="text-white/80 mb-8">
              Customize with texture, visual appeal, or extra benefits.
            </p>
            <div className="space-y-4">
              {ADDITIVES.map((o) => (
                <OptionCard
                  key={o.id}
                  opt={o}
                  selected={additive.id === o.id}
                  onSelect={() => setAdditive(o)}
                />
              ))}
            </div>
            <div className="flex justify-between mt-10">
              <button onClick={() => setStep(2)} className={btnSecondary}>
                Back
              </button>
              <button onClick={() => setStep(4)} className={btnPrimary}>
                Review Order
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="animate-fade-in-up">
            <h2 className="font-serif text-3xl md:text-4xl text-gold mb-2">Your Custom Bar</h2>
            <p className="text-white/80 mb-8">
              Review your selections and provide delivery details.
            </p>

            <div className="bg-gold/15 border-2 border-gold rounded-xl p-6 mb-8">
              {[
                ["Base Oil", base.name],
                ["Scent", scent.name],
                ["Additive", additive.name],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between mb-3 text-white/90">
                  <span>{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
              <div className="border-t-2 border-gold pt-4 mt-4 flex justify-between items-center">
                <span className="text-white">Total Price</span>
                <span className="text-gold text-2xl font-bold">Rs. {total}</span>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className={labelCls}>Full Name *</label>
                <input
                  className={inputCls}
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className={labelCls}>WhatsApp Number *</label>
                <input
                  type="tel"
                  className={inputCls}
                  placeholder="03001234567 or +92-300-1234567"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                />
                {errors.whatsapp && <p className="text-red-400 text-sm mt-1">{errors.whatsapp}</p>}
              </div>
              <div>
                <label className={labelCls}>Delivery Address *</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  placeholder="House No., Street, City, Area Code"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
                {errors.address && <p className="text-red-400 text-sm mt-1">{errors.address}</p>}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between gap-4 mt-10">
              <button onClick={() => setStep(3)} className={btnSecondary}>
                Back
              </button>
              <button onClick={placeOrder} className={btnPrimary}>
                Place Order via WhatsApp
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
