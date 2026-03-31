import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Menu,
  Mountain,
  Navigation,
  Phone,
  Plane,
  Star,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Fleet", href: "#fleet" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
];

const FLEET = [
  {
    name: "Toyota Innova",
    image: "/assets/generated/car-innova.dim_600x400.jpg",
    seats: "7 Seater",
    type: "Premium SUV",
    desc: "Ideal for family trips and group outstation journeys.",
    badge: "Most Popular",
  },
  {
    name: "Maruti Ertiga",
    image: "/assets/generated/car-ertiga.dim_600x400.jpg",
    seats: "7 Seater",
    type: "Comfortable MPV",
    desc: "Best for group travel with spacious interiors.",
    badge: "Best Value",
  },
  {
    name: "Toyota Rumion",
    image: "/assets/generated/car-rumion.dim_600x400.jpg",
    seats: "5 Seater",
    type: "Spacious Sedan",
    desc: "Smooth highway rides with premium comfort.",
    badge: null,
  },
  {
    name: "Hyundai Aura",
    image: "/assets/generated/car-aura.dim_600x400.jpg",
    seats: "5 Seater",
    type: "Compact Sedan",
    desc: "Perfect for city commutes & airport transfers.",
    badge: null,
  },
];

const SERVICES = [
  {
    icon: Plane,
    title: "Airport Pickup & Drop",
    desc: "On-time guaranteed airport transfers, 24/7 availability. Never miss a flight again.",
    featured: true,
  },
  {
    icon: MapPin,
    title: "Local City Tours",
    desc: "Explore the city at your pace with our experienced and knowledgeable drivers.",
    featured: false,
  },
  {
    icon: Navigation,
    title: "Outstation Trips",
    desc: "Long-distance journeys made comfortable, affordable, and truly memorable.",
    featured: false,
  },
  {
    icon: Briefcase,
    title: "Corporate Travel",
    desc: "Reliable and professional travel solutions tailored for businesses.",
    featured: false,
  },
];

const WHY_US = [
  { icon: Clock, text: "24/7 Customer Support" },
  { icon: Users, text: "Experienced & Courteous Drivers" },
  { icon: Star, text: "Clean & Well-Maintained Vehicles" },
  { icon: CheckCircle2, text: "On-Time Pickup Guarantee" },
  { icon: Mountain, text: "Affordable & Transparent Pricing" },
  { icon: Navigation, text: "GPS-Enabled Vehicles" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  function handleNavClick() {
    setMenuOpen(false);
  }

  function handleFormChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setForm({ name: "", phone: "", email: "", message: "" });
      toast.success("Message sent! Manoj Dhiman will contact you shortly.");
    }, 1200);
  }

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen font-sans bg-white">
      <Toaster position="top-right" />

      {/* ── NAVBAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md py-2" : "bg-white/95 py-3"
        }`}
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 group"
            data-ocid="nav.link"
          >
            <div className="w-9 h-9 rounded-full bg-brand-blue flex items-center justify-center">
              <Mountain className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <span className="block font-display font-800 text-brand-blue text-[15px] leading-none">
                My Raah
              </span>
              <span className="block text-[10px] text-brand-orange font-semibold tracking-wider uppercase">
                Tour & Travel
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-ocid="nav.link"
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-brand-blue transition-colors rounded-md hover:bg-brand-light-bg"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:7404012010">
              <Button
                size="sm"
                className="bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold px-5 rounded-full shadow"
                data-ocid="nav.primary_button"
              >
                Book Now
              </Button>
            </a>
          </div>

          {/* Mobile menu */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-1 shadow-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleNavClick}
                data-ocid="nav.link"
                className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-brand-blue hover:bg-brand-light-bg rounded-md"
              >
                {link.label}
              </a>
            ))}
            <a href="tel:7404012010" onClick={handleNavClick}>
              <Button
                size="sm"
                className="w-full mt-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-semibold rounded-full"
                data-ocid="nav.primary_button"
              >
                Book Now
              </Button>
            </a>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
        data-ocid="hero.section"
      >
        <img
          src="/assets/generated/hero-bg.dim_1400x700.jpg"
          alt="Travel destinations"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-brand-orange/20 border border-brand-orange/40 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
            <Plane className="w-3.5 h-3.5" />
            Airport Pickup & Drop Available 24/7
          </div>
          <h1 className="font-display font-extrabold text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-4">
            My Raah
            <span className="block text-brand-orange">Tour & Travel</span>
          </h1>
          <p className="text-white/90 text-lg sm:text-xl md:text-2xl font-medium mb-3 max-w-2xl mx-auto">
            Your Journey, Our Responsibility
          </p>
          <p className="text-white/75 text-base sm:text-lg mb-8 max-w-xl mx-auto italic">
            Travel with Comfort &amp; Trust
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#contact">
              <Button
                size="lg"
                className="bg-brand-orange hover:bg-brand-orange-dark text-white font-bold px-8 py-4 text-base rounded-full shadow-xl"
                data-ocid="hero.primary_button"
              >
                Plan Your Trip
              </Button>
            </a>
            <a href="#fleet">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/15 font-semibold px-8 py-4 text-base rounded-full backdrop-blur-sm"
                data-ocid="hero.secondary_button"
              >
                View Our Fleet
              </Button>
            </a>
          </div>
          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-4 max-w-md mx-auto">
            {[
              { val: "500+", label: "Happy Clients" },
              { val: "4", label: "Premium Cars" },
              { val: "24/7", label: "Availability" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-display font-extrabold text-brand-orange">
                  {s.val}
                </div>
                <div className="text-white/70 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-1">
            <div className="w-1.5 h-2.5 rounded-full bg-white/70" />
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section
        id="about"
        className="py-20 bg-brand-light-bg"
        data-ocid="about.section"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-brand-orange text-sm font-bold uppercase tracking-widest">
            About Us
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 mt-2 mb-4">
            Welcome to My Raah Tour & Travel
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Founded by <strong className="text-brand-blue">Manoj Dhiman</strong>
            , My Raah Tour & Travel is your trusted travel partner for
            comfortable, safe, and affordable journeys. Whether it's a quick
            city ride, an airport transfer, or an extended outstation trip —
            we've got you covered with our premium fleet and experienced
            drivers.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                icon: CheckCircle2,
                title: "Licensed & Insured",
                sub: "All vehicles fully insured",
              },
              {
                icon: Star,
                title: "5★ Service",
                sub: "Top-rated by our customers",
              },
              {
                icon: Clock,
                title: "Punctual",
                sub: "Always on time, every time",
              },
              {
                icon: Users,
                title: "Expert Drivers",
                sub: "Trained & professional staff",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-5 shadow-card text-center"
              >
                <item.icon className="w-7 h-7 text-brand-orange mx-auto mb-2" />
                <div className="font-bold text-gray-900 text-sm">
                  {item.title}
                </div>
                <div className="text-gray-500 text-xs mt-0.5">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FLEET ── */}
      <section id="fleet" className="py-20 bg-white" data-ocid="fleet.section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-brand-orange text-sm font-bold uppercase tracking-widest">
              Our Fleet
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 mt-2 mb-3">
              Choose Your Ride
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Pick from our carefully maintained vehicles, each designed to make
              your journey comfortable and memorable.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FLEET.map((car, i) => (
              <div
                key={car.name}
                className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                data-ocid={`fleet.item.${i + 1}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {car.badge && (
                    <span className="absolute top-3 left-3 bg-brand-orange text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                      {car.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-gray-900 text-lg">
                    {car.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 mb-2">
                    <span className="bg-brand-blue/10 text-brand-blue text-xs font-semibold px-2 py-0.5 rounded-full">
                      {car.seats}
                    </span>
                    <span className="text-gray-400 text-xs">{car.type}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {car.desc}
                  </p>
                  <a href="#contact">
                    <Button
                      size="sm"
                      className="w-full mt-4 bg-brand-blue hover:bg-brand-blue-dark text-white font-semibold rounded-full"
                      data-ocid={`fleet.item.${i + 1}.primary_button`}
                    >
                      Book Now
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section
        id="services"
        className="py-20 bg-brand-light-bg"
        data-ocid="services.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-brand-orange text-sm font-bold uppercase tracking-widest">
              Services
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 mt-2 mb-3">
              What We Offer
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              From city rides to long-distance journeys — My Raah handles every
              travel need.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((svc, i) => (
              <div
                key={svc.title}
                className={`rounded-2xl p-7 text-center transition-all duration-300 hover:-translate-y-1 ${
                  svc.featured
                    ? "bg-brand-blue text-white shadow-xl"
                    : "bg-white border border-gray-100 shadow-card hover:shadow-card-hover"
                }`}
                data-ocid={`services.item.${i + 1}`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                    svc.featured ? "bg-white/15" : "bg-brand-orange/10"
                  }`}
                >
                  <svc.icon
                    className={`w-7 h-7 ${
                      svc.featured ? "text-brand-orange" : "text-brand-orange"
                    }`}
                  />
                </div>
                {svc.featured && (
                  <span className="inline-block bg-brand-orange text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide mb-2">
                    Featured
                  </span>
                )}
                <h3
                  className={`font-display font-bold text-lg mb-2 ${
                    svc.featured ? "text-white" : "text-gray-900"
                  }`}
                >
                  {svc.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    svc.featured ? "text-white/80" : "text-gray-500"
                  }`}
                >
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20 bg-white" data-ocid="whyus.section">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-brand-orange text-sm font-bold uppercase tracking-widest">
              Why Us
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 mt-2">
              Why Choose My Raah?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_US.map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-4 bg-brand-light-bg rounded-xl px-5 py-4 hover:shadow-card transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-full bg-brand-orange/15 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-brand-orange" />
                </div>
                <span className="font-semibold text-gray-800 text-sm">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        className="py-20 bg-brand-blue"
        data-ocid="contact.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-brand-orange text-sm font-bold uppercase tracking-widest">
              Contact
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2 mb-3">
              Start Your Journey Today
            </h2>
            <p className="text-white/70 text-base">
              Contact <strong className="text-white">Manoj Dhiman</strong> for
              bookings & inquiries
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Form */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="font-display font-bold text-gray-900 text-xl mb-6">
                Send a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label
                    htmlFor="name"
                    className="text-gray-700 font-medium text-sm mb-1.5 block"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleFormChange}
                    required
                    data-ocid="contact.input"
                    className="rounded-xl border-gray-200 focus:border-brand-blue focus:ring-brand-blue"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="phone"
                    className="text-gray-700 font-medium text-sm mb-1.5 block"
                  >
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Your mobile number"
                    value={form.phone}
                    onChange={handleFormChange}
                    required
                    data-ocid="contact.input"
                    className="rounded-xl border-gray-200 focus:border-brand-blue focus:ring-brand-blue"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="email"
                    className="text-gray-700 font-medium text-sm mb-1.5 block"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleFormChange}
                    data-ocid="contact.input"
                    className="rounded-xl border-gray-200 focus:border-brand-blue focus:ring-brand-blue"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="text-gray-700 font-medium text-sm mb-1.5 block"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your travel plans..."
                    rows={4}
                    value={form.message}
                    onChange={handleFormChange}
                    required
                    data-ocid="contact.textarea"
                    className="rounded-xl border-gray-200 focus:border-brand-blue focus:ring-brand-blue resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full bg-brand-orange hover:bg-brand-orange-dark text-white font-bold rounded-full py-3"
                  data-ocid="contact.submit_button"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Contact details */}
            <div className="text-white space-y-6">
              <div>
                <h3 className="font-display font-bold text-2xl mb-2">
                  Get in Touch
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  We're available 24/7 for your travel needs. Reach out to us
                  via call, email, or fill the form and we'll get back to you
                  promptly.
                </p>
              </div>
              <div className="space-y-4">
                <a
                  href="tel:7404012010"
                  className="flex items-center gap-4 bg-white/10 hover:bg-white/15 rounded-2xl p-5 transition-colors group"
                  data-ocid="contact.link"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-orange flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white/60 text-xs font-medium uppercase tracking-widest">
                      Call Us
                    </div>
                    <div className="text-white font-bold text-lg group-hover:text-brand-orange transition-colors">
                      74040 12010
                    </div>
                    <div className="text-white/50 text-xs">
                      Manoj Dhiman — Available 24/7
                    </div>
                  </div>
                </a>
                <a
                  href="mailto:myraah.tour.travel@gmail.com"
                  className="flex items-center gap-4 bg-white/10 hover:bg-white/15 rounded-2xl p-5 transition-colors group"
                  data-ocid="contact.link"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-orange flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-white/60 text-xs font-medium uppercase tracking-widest">
                      Email Us
                    </div>
                    <div className="text-white font-semibold text-sm group-hover:text-brand-orange transition-colors break-all">
                      myraah.tour.travel@gmail.com
                    </div>
                  </div>
                </a>
              </div>
              <div className="bg-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Plane className="w-5 h-5 text-brand-orange" />
                  <span className="font-bold text-white">
                    Airport Services Available
                  </span>
                </div>
                <p className="text-white/70 text-sm leading-relaxed">
                  Airport Pickup & Drop services available round the clock.
                  Pre-book your transfer to ensure a stress-free journey to/from
                  the airport.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-950 text-white" data-ocid="footer.section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center">
                  <Mountain className="w-4 h-4 text-white" />
                </div>
                <span className="font-display font-bold text-brand-orange">
                  My Raah Tour & Travel
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your Journey, Our Responsibility. Travel with Comfort & Trust.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      data-ocid="footer.link"
                      className="text-gray-400 hover:text-brand-orange text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-4">
                Contact
              </h4>
              <div className="space-y-3">
                <a
                  href="tel:7404012010"
                  className="flex items-center gap-2 text-gray-400 hover:text-brand-orange transition-colors text-sm"
                  data-ocid="footer.link"
                >
                  <Phone className="w-4 h-4" />
                  74040 12010
                </a>
                <a
                  href="mailto:myraah.tour.travel@gmail.com"
                  className="flex items-center gap-2 text-gray-400 hover:text-brand-orange transition-colors text-sm break-all"
                  data-ocid="footer.link"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  myraah.tour.travel@gmail.com
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} My Raah Tour & Travel. All rights reserved.
              Owned by Manoj Dhiman.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-orange transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
