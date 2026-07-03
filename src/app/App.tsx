import { useState, useEffect, useRef } from "react";
import {
  Phone, MessageCircle, Menu, X, ChevronLeft, ChevronRight,
  CheckCircle, Clock, Shield, Award, Wrench, Home, Building2,
  Zap, AlertTriangle, ArrowRight, ArrowUpRight, MapPin, Mail,
  Facebook, Instagram, Twitter, Youtube, Plus, Minus, Droplets,
  Filter, Send
} from "lucide-react";
import heroBanner from "figma:asset/hero-plumbing.png";

// ── palette (referenced inline for precision) ─────────────────────────────
const C = {
  paper:   "#F3EFE6",
  ink:     "#16130E",
  rust:    "#C04E18",
  steel:   "#1C3D56",
  warm:    "#EAE4D8",
  muted:   "#6E6459",
  divider: "rgba(22,19,14,0.1)",
  dark:    "#111009",
};

// ── data ──────────────────────────────────────────────────────────────────
const PHONE   = "+234 803 000 0000";
const WA_LINK = "https://wa.me/2348030000000";
const EMAIL   = "info@sahdamsplumbing.com.ng";
const ADDRESS = "12 Orchid Road, Lekki Phase 2, Lagos";

const heroSlides = [
  { url: heroBanner, alt: "Sah Dams Plumbing — Reliable, Professional, Affordable" },
  { url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop&auto=format", alt: "Close-up of industrial pipe fittings" },
  { url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&h=1080&fit=crop&auto=format", alt: "Water flowing through copper pipe" },
  { url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1920&h=1080&fit=crop&auto=format", alt: "Plumber at work on a job site" },
];

const stats = [
  { value: 12,   suffix: "+",   label: "Years operating in Lagos" },
  { value: 3400, suffix: "+",   label: "Jobs completed" },
  { value: 45,   suffix: "min", label: "Average site response" },
  { value: 28,   suffix: "",    label: "Licensed technicians" },
];

interface Svc { name: string; desc: string; }
interface Cat { id: string; label: string; Icon: React.ElementType; svcs: Svc[]; }

const cats: Cat[] = [
  { id: "residential", label: "Residential", Icon: Home, svcs: [
    { name: "Leak Detection and Repair",        desc: "Hidden leaks found behind walls and under slabs before they become structural problems." },
    { name: "Pipe Installation and Replacement", desc: "Full copper, PVC, or PEX re-piping for new builds and aging systems." },
    { name: "Drain Cleaning and Unclogging",     desc: "Blocked kitchen drains, bathroom drains, and floor traps cleared the same day." },
    { name: "Sanitary Ware Installation",        desc: "Toilets, sinks, bathtubs, and bidets fitted, sealed, and tested before we leave." },
    { name: "Bathroom and Kitchen Remodeling",   desc: "Plumbing for renovations — relocation, new runs, tiling-ready rough-in." },
    { name: "Water Heater Install and Repair",   desc: "Storage, instant, and solar water heaters installed and serviced." },
  ]},
  { id: "water-supply", label: "Water Supply", Icon: Droplets, svcs: [
    { name: "Borehole Drilling and Installation", desc: "Site survey, drilling, casing, and full installation to Lagos State regulations." },
    { name: "Pump Supply and Installation",       desc: "Submersible, surface, and booster pumps sized for your building's demand." },
    { name: "Water Pressure Solutions",           desc: "Pressure tanks, regulators, and booster systems for consistent flow on every floor." },
    { name: "Water Tank Installation and Cleaning", desc: "Overhead and underground tanks installed, sealed, and sanitized." },
    { name: "Water Treatment and Purification",   desc: "RO filtration, UV treatment, and chemical dosing for safe drinking water." },
    { name: "Water Metering and Sub-metering",    desc: "Individual meters for multi-tenant buildings to track consumption accurately." },
  ]},
  { id: "waste", label: "Waste and Sewage", Icon: Filter, svcs: [
    { name: "Septic Tank Installation and Servicing", desc: "Design, excavation, installation, and scheduled pumping contracts." },
    { name: "Sewage Treatment Plants",            desc: "Compact treatment plants for estates without public sewers." },
    { name: "Sewer Line Repair and Replacement",  desc: "Broken or collapsed sewer lines diagnosed, repaired, or replaced." },
    { name: "Dislodging and Waste Evacuation",    desc: "Rapid vacuum tanker dispatch for blocked or full holding tanks." },
    { name: "CCTV Drain and Pipe Inspection",     desc: "Camera surveys inside pipes to pinpoint cracks and blockages." },
    { name: "Pipe Relining and Trenchless Repair", desc: "Structural liner fitted inside damaged pipes without digging up landscaping." },
  ]},
  { id: "commercial", label: "Commercial", Icon: Building2, svcs: [
    { name: "New Construction M and E Plumbing",  desc: "Full mechanical and engineering plumbing design and installation." },
    { name: "Industrial Piping Systems",          desc: "Process pipework, chemical lines, and high-pressure systems for factories." },
    { name: "Backflow Prevention and Testing",    desc: "Cross-connection control devices installed and tested to protect potable water." },
    { name: "Fire Hydrant and Sprinkler Systems", desc: "Design, installation, and annual servicing of fire-fighting water systems." },
    { name: "Commercial Maintenance Contracts",   desc: "Scheduled quarterly or monthly inspections across your full building." },
  ]},
  { id: "specialty", label: "Specialty", Icon: Zap, svcs: [
    { name: "Gas Line Installation and Repair",   desc: "LPG and natural gas pipework laid, tested, and certified before use." },
    { name: "Swimming Pool Plumbing",             desc: "Circulation, filtration, heating, and pool maintenance contracts." },
    { name: "Fountain and Water Feature Install", desc: "Recirculating systems for decorative fountains and garden features." },
    { name: "Sump Pump Install and Repair",       desc: "Basement water removal systems installed and maintained." },
    { name: "Water Damage and Flood Cleanup",     desc: "Rapid water extraction, drying, and mold inspection after flooding." },
  ]},
  { id: "emergency", label: "Emergency", Icon: AlertTriangle, svcs: [
    { name: "24/7 Emergency Callout", desc: "Burst pipes, blocked drains, gas leaks, and flooding. We answer at midnight, on weekends, and on public holidays. No answering service." },
  ]},
];

const whyUs = [
  { Icon: Shield,       title: "Licensed and Insured",       desc: "Every technician is COREN-registered. Your property is covered." },
  { Icon: Award,        title: "12-Month Workmanship Warranty", desc: "We come back and fix it free if anything we touched fails within a year." },
  { Icon: Clock,        title: "45-Minute Response",          desc: "For Lagos Island and Ikeja jobs, a technician is on site within 45 minutes." },
  { Icon: CheckCircle,  title: "Transparent Pricing",         desc: "You see the full written quote before any work starts. No surprise invoices." },
  { Icon: Wrench,       title: "Genuine Materials Only",      desc: "Wavin, Georg Fischer, Grundfos. No market fakes. Parts come with receipts." },
  { Icon: Home,         title: "Clean Work Sites",            desc: "We arrive in uniform, lay dust sheets, and leave cleaner than we found it." },
];

const process = [
  { n: "01", title: "Call or WhatsApp Us",             desc: "Tell us what is happening. We ask a few questions to dispatch the right technician." },
  { n: "02", title: "Free Inspection and Quote",       desc: "The technician diagnoses the problem and gives you a written quote before touching anything." },
  { n: "03", title: "Work Is Done",                   desc: "You approve the quote. We do the job on time, with genuine materials." },
  { n: "04", title: "Quality Check and Sign-Off",     desc: "We pressure-test everything and confirm it is right before we pack up." },
  { n: "05", title: "12-Month Warranty Issued",       desc: "You receive written warranty documentation. Our number stays on your phone." },
];

const plans = [
  { label: "Residential", price: "₦45,000", period: "per quarter", popular: false, features: ["Quarterly full-property inspection", "Drain flush and preventive clean", "Water heater service and anode check", "All fixtures tested and adjusted", "10% off all repair call-outs", "Priority scheduling"] },
  { label: "Commercial",  price: "₦120,000", period: "per month",   popular: true,  features: ["Monthly property-wide inspection", "All drainage and sewage checked", "Pump performance testing", "Backflow device testing", "Same-day emergency response", "Dedicated account manager", "15% off parts and materials"] },
  { label: "Industrial",  price: "Custom",   period: "bespoke contract", popular: false, features: ["Tailored inspection schedule", "Process pipework and pressure systems", "CCTV surveys included", "Full compliance documentation", "24/7 on-call engineer", "Monthly engineering reports"] },
];

const testimonials = [
  { name: "Chidinma Okafor",     area: "Lekki Phase 1",    svc: "Emergency Burst Pipe",              text: "Called at 11pm, they were at my door by midnight. Fixed it cleanly and charged exactly what they quoted. I have not used anyone else since." },
  { name: "Emeka Nwosu",         area: "Victoria Island",  svc: "CCTV Inspection and Re-piping",     text: "Three other companies could not trace the leak. Sah Dams found it in 20 minutes with a camera. The re-pipe was done in a day and a half." },
  { name: "Adaeze Eze-Williams", area: "Ajah",             svc: "Borehole Installation",             text: "Two years running and the borehole is still perfect. They came back for the annual service without me chasing and spotted a valve issue before it got serious." },
  { name: "Femi Adeleke",        area: "Ikeja GRA",        svc: "Bathroom Remodeling",               text: "Three bathrooms remodeled. They handled all the plumbing while my tiler worked alongside them. Zero conflicts, tiles went down on day four as planned." },
  { name: "Blessing Achebe",     area: "Ikoyi",            svc: "Septic Tank Pumping and Repair",    text: "Tank backed up on a Saturday morning. Called at 7am, pumped by 10am. They also found a cracked inlet pipe and fixed it on the spot." },
];

const faqs = [
  { q: "How quickly can you respond to an emergency?",       a: "For Lagos Island and Ikeja, we target 45 minutes. Other mainland areas allow 60 to 90 minutes depending on traffic. Emergency calls go straight to the on-call technician, not an answering service." },
  { q: "Do you charge for the inspection and quote?",        a: "The inspection and written quote are free within our standard service area. There is no obligation to proceed." },
  { q: "What warranty do you give on completed work?",       a: "All workmanship carries a 12-month warranty. If something we installed or repaired fails through no fault of your own, we come back and fix it at no charge." },
  { q: "Which areas of Lagos do you cover?",                 a: "Lekki Phase 1 and 2, Ajah, Sangotedo, Victoria Island, Ikoyi, Lagos Island, Surulere, Yaba, Maryland, Ikeja, Ojodu, Magodo, Ketu, and most of the mainland." },
  { q: "Do you handle gas line work?",                       a: "Yes. We install and repair LPG and natural gas pipelines. All gas work is pressure-tested and certified before handover." },
  { q: "What payment methods do you accept?",                a: "Bank transfer, cash, and POS on site. Contracts are invoiced monthly or quarterly as agreed." },
];

const areas = ["Lekki Phase 1","Lekki Phase 2","Ajah","Sangotedo","Ibeju-Lekki","Victoria Island","Ikoyi","Lagos Island","Surulere","Yaba","Maryland","Ikeja","Ojodu","Magodo","Ketu","Gbagada","Mushin"];

const gallery = [
  { before: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=700&h=460&fit=crop&auto=format", after: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=460&fit=crop&auto=format", label: "Bathroom Re-pipe", location: "Lekki Phase 1" },
  { before: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=700&h=460&fit=crop&auto=format", after: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&h=460&fit=crop&auto=format", label: "Borehole Installation", location: "Ajah" },
  { before: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=700&h=460&fit=crop&auto=format", after: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700&h=460&fit=crop&auto=format", label: "Drain Repair", location: "Victoria Island" },
];

// ── hooks ─────────────────────────────────────────────────────────────────
function useCountUp(target: number, active: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let v = 0;
    const step = target / (1600 / 16);
    const t = setInterval(() => {
      v += step;
      if (v >= target) { setN(target); clearInterval(t); }
      else setN(Math.floor(v));
    }, 16);
    return () => clearInterval(t);
  }, [active, target]);
  return n;
}

function useInView(threshold = 0.35) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { threshold });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, [threshold]);
  return { ref, seen };
}

// ── StatNum ───────────────────────────────────────────────────────────────
function StatNum({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const n = useCountUp(value, active);
  return (
    <div className="py-10 px-8 flex flex-col gap-1.5">
      <span style={{ fontFamily: "'Fraunces', serif", color: C.rust }} className="text-6xl font-black leading-none tabular-nums">
        {n}{suffix}
      </span>
      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: C.muted, letterSpacing: "0.1em" }} className="uppercase">
        {label}
      </span>
    </div>
  );
}

// ── main ──────────────────────────────────────────────────────────────────
export default function App() {
  const [slide, setSlide] = useState(0);
  const [activeCat, setActiveCat] = useState("residential");
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [tIdx, setTIdx] = useState(0);
  const [sliders, setSliders] = useState<Record<number, number>>({ 0: 50, 1: 50, 2: 50 });
  const [form, setForm] = useState({ name: "", phone: "", whatsapp: "", address: "", service: "", urgency: "standard", date: "", description: "" });
  const [sent, setSent] = useState(false);
  const [errs, setErrs] = useState<Record<string, string>>({});

  const { ref: statsRef, seen: statsOn } = useInView(0.3);

  // hero auto-advance
  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 5500);
    return () => clearInterval(t);
  }, []);

  // testimonial auto-rotate
  useEffect(() => {
    const t = setInterval(() => setTIdx(i => (i + 1) % testimonials.length), 6500);
    return () => clearInterval(t);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!form.phone.trim())   e.phone   = "Phone is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.service)        e.service = "Please select a service";
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) setSent(true);
  };

  const curCat = cats.find(c => c.id === activeCat)!;

  // shared type styles
  const displayFont = { fontFamily: "'Fraunces', serif" };
  const monoFont    = { fontFamily: "'Geist Mono', monospace" };
  const bodyFont    = { fontFamily: "'Plus Jakarta Sans', sans-serif" };
  const Label = ({ children }: { children: string }) => (
    <p style={{ ...monoFont, fontSize: 11, color: C.rust, letterSpacing: "0.12em" }} className="uppercase mb-4 flex items-center gap-2.5">
      <span style={{ display: "inline-block", width: 28, height: 1, background: C.rust }} />
      {children}
    </p>
  );

  return (
    <div style={{ ...bodyFont, background: C.paper, color: C.ink }}>

      {/* ── utility bar ──────────────────────────────────────────── */}
      <div style={{ background: C.dark, borderBottom: `1px solid rgba(255,255,255,0.06)` }}>
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between" style={{ height: 38 }}>
          <span style={{ ...monoFont, fontSize: 11, color: "rgba(255,255,255,0.45)" }} className="flex items-center gap-3">
            <AlertTriangle size={11} style={{ color: "#EF4444" }} />
            <span style={{ color: "#EF4444" }}>24/7 Emergency:</span>
            <a href={`tel:${PHONE}`} style={{ color: "rgba(255,255,255,0.6)" }} className="hover:text-white transition-colors">{PHONE}</a>
            <span className="hidden sm:inline" style={{ color: "rgba(255,255,255,0.2)" }}>|</span>
            <span className="hidden sm:inline">Mon to Sat  7am to 8pm</span>
          </span>
          <div className="flex items-center gap-4">
            <a href={WA_LINK} target="_blank" rel="noreferrer"
              style={{ ...monoFont, fontSize: 11, color: "rgba(255,255,255,0.4)" }}
              className="flex items-center gap-1.5 hover:text-white transition-colors">
              <MessageCircle size={11} /> WhatsApp
            </a>
            <a href={`mailto:${EMAIL}`} style={{ ...monoFont, fontSize: 11, color: "rgba(255,255,255,0.4)" }}
              className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail size={11} /> {EMAIL}
            </a>
          </div>
        </div>
      </div>

      {/* ── nav ──────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50" style={{ background: "rgba(243,239,230,0.96)", borderBottom: `1px solid ${C.divider}`, backdropFilter: "blur(12px)" }}>
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between" style={{ height: 64 }}>
          <button onClick={() => go("hero")} className="flex items-center gap-3">
            <div style={{ width: 36, height: 36, background: C.rust, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Droplets size={17} color="white" />
            </div>
            <div>
              <div style={{ ...displayFont, fontSize: 16, fontWeight: 900, lineHeight: 1, color: C.ink, letterSpacing: "-0.01em" }}>SAH DAMS</div>
              <div style={{ ...monoFont, fontSize: 9, color: C.muted, letterSpacing: "0.15em" }}>PLUMBING SOLUTION</div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-0.5">
            {[["Services","services"],["Why Us","why-us"],["How It Works","how-it-works"],["Pricing","pricing"],["Gallery","gallery"],["Areas","service-areas"],["Contact","contact"]].map(([l,id]) => (
              <button key={id} onClick={() => go(id)}
                style={{ ...bodyFont, fontSize: 13.5, color: C.muted, padding: "6px 12px", borderRadius: 4 }}
                className="hover:text-foreground transition-colors">
                {l}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href={`tel:${PHONE}`} style={{ ...monoFont, fontSize: 12, color: C.muted }} className="flex items-center gap-1.5 hover:text-foreground transition-colors">
              <Phone size={13} /> {PHONE}
            </a>
            <button onClick={() => go("contact")}
              style={{ background: C.rust, color: "white", fontSize: 13.5, fontWeight: 600, padding: "9px 20px", borderRadius: 5 }}
              className="hover:opacity-90 transition-opacity">
              Free Quote
            </button>
          </div>

          <button onClick={() => setMenuOpen(o => !o)} className="lg:hidden p-2">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div style={{ background: C.paper, borderTop: `1px solid ${C.divider}` }} className="lg:hidden px-5 pb-5">
            {[["Services","services"],["Why Us","why-us"],["How It Works","how-it-works"],["Pricing","pricing"],["Gallery","gallery"],["Areas","service-areas"],["Contact","contact"]].map(([l,id]) => (
              <button key={id} onClick={() => go(id)}
                style={{ borderBottom: `1px solid ${C.divider}`, color: C.muted, fontSize: 14 }}
                className="block w-full text-left py-3.5 hover:text-foreground transition-colors">
                {l}
              </button>
            ))}
            <button onClick={() => go("contact")}
              style={{ background: C.rust, color: "white", fontWeight: 600, fontSize: 14, borderRadius: 5, padding: "11px 0", marginTop: 14, display: "block", width: "100%", textAlign: "center" }}>
              Get a Free Quote
            </button>
          </div>
        )}
      </header>

      {/* ── hero ─────────────────────────────────────────────────── */}
      <section id="hero" className="relative overflow-hidden" style={{ minHeight: "92vh", maxHeight: 920, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        {heroSlides.map((s, i) => (
          <div key={i} className="absolute inset-0 transition-opacity duration-1000" style={{ opacity: i === slide ? 1 : 0, zIndex: 0 }}>
            <img src={s.url} alt={s.alt} className="w-full h-full object-cover" style={{ animation: i === slide ? "kbz 7s ease-out forwards" : "none" }} />
          </div>
        ))}
        {/* gradient */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #111009 45%, rgba(17,16,9,0.5) 75%, rgba(17,16,9,0.2) 100%)", zIndex: 1 }} />
        {/* noise overlay */}
        <div className="absolute inset-0" style={{ zIndex: 2, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`, opacity: 0.4 }} />

        <div className="relative max-w-7xl mx-auto px-5 w-full pb-16 pt-32" style={{ zIndex: 3 }}>
          {/* label row */}
          <div className="flex items-center gap-3 mb-7">
            <span style={{ ...monoFont, fontSize: 11, color: C.rust, letterSpacing: "0.14em" }} className="uppercase">Lagos Plumbing Specialists</span>
            <span style={{ width: 1, height: 14, background: "rgba(255,255,255,0.2)" }} />
            <span style={{ ...monoFont, fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em" }} className="uppercase">Est. 2012</span>
          </div>

          <h1 style={{ ...displayFont, color: "white", lineHeight: 0.95, letterSpacing: "-0.025em" }}
            className="text-6xl sm:text-7xl lg:text-[88px] font-black mb-7 max-w-3xl">
            Lagos{"'"}s Most<br />
            <em style={{ color: C.rust, fontStyle: "italic" }}>Trusted</em>{" "}
            Plumbing<br />Team
          </h1>

          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 17, lineHeight: 1.65, maxWidth: 500 }} className="mb-10">
            Same-day leak fixes, borehole drilling, drain clearing, and 24/7 emergency callouts across Lagos. Transparent pricing. 12-month workmanship warranty.
          </p>

          <div className="flex flex-wrap gap-3 mb-12 hero-cta">
            <button onClick={() => go("contact")}
              style={{ background: C.rust, color: "white", fontWeight: 700, fontSize: 15, padding: "14px 28px", borderRadius: 6, display: "flex", alignItems: "center", gap: 8 }}
              className="hover:opacity-90 transition-opacity">
              Get a Free Quote <ArrowRight size={16} />
            </button>
            <a href={WA_LINK} target="_blank" rel="noreferrer"
              style={{ border: "1.5px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.85)", fontWeight: 600, fontSize: 15, padding: "14px 28px", borderRadius: 6, display: "flex", alignItems: "center", gap: 8 }}
              className="hover:border-white/40 transition-colors">
              <MessageCircle size={16} /> WhatsApp Now
            </a>
          </div>

          {/* trust row */}
          <div className="flex flex-wrap gap-x-7 gap-y-2.5">
            {["COREN Licensed and Insured","12-Month Warranty","Free On-Site Quote","24/7 Emergency"].map(b => (
              <span key={b} style={{ ...monoFont, fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 6 }} className="uppercase">
                <CheckCircle size={12} style={{ color: C.rust }} /> {b}
              </span>
            ))}
          </div>

          {/* slide dots */}
          <div className="flex gap-1.5 mt-10">
            {heroSlides.map((_,i) => (
              <button key={i} onClick={() => setSlide(i)}
                style={{ height: 2, borderRadius: 2, transition: "all 0.3s", background: i === slide ? C.rust : "rgba(255,255,255,0.25)", width: i === slide ? 32 : 12 }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── stats ────────────────────────────────────────────────── */}
      <div ref={statsRef} style={{ background: C.warm, borderBottom: `1px solid ${C.divider}` }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 stats-grid" style={{ borderRight: `1px solid ${C.divider}` }}>
          {stats.map(s => (
            <div key={s.label} style={{ borderLeft: `1px solid ${C.divider}`, borderBottom: `1px solid ${C.divider}` }}>
              <StatNum value={s.value} suffix={s.suffix} label={s.label} active={statsOn} />
            </div>
          ))}
        </div>
      </div>

      {/* ── services ─────────────────────────────────────────────── */}
      <section id="services" style={{ padding: "96px 0", borderBottom: `1px solid ${C.divider}` }}>
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-[280px_1fr] gap-16 services-layout">
            {/* left */}
            <div>
              <Label>What We Do</Label>
              <h2 style={{ ...displayFont, fontSize: 42, fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em", color: C.ink }} className="mb-5">
                Full Service Plumbing
              </h2>
              <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.7 }} className="mb-8">
                Every plumbing need from a dripping tap to a full estate water system.
              </p>
              {/* cat list */}
              <div className="flex flex-col gap-0.5 cat-buttons">
                {cats.map(c => {
                  const Ic = c.Icon;
                  const active = activeCat === c.id;
                  return (
                    <button key={c.id} onClick={() => setActiveCat(c.id)}
                      style={{
                        display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", borderRadius: 6, textAlign: "left",
                        background: active ? C.rust : "transparent",
                        color: active ? "white" : C.muted,
                        fontWeight: active ? 600 : 400, fontSize: 14,
                        transition: "all 0.15s",
                      }}
                      className="hover:bg-muted">
                      <Ic size={15} style={{ opacity: active ? 1 : 0.6 }} />
                      {c.label}
                      {active && <ArrowRight size={13} style={{ marginLeft: "auto" }} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* right: service list */}
            <div>
              <div style={{ borderTop: `1px solid ${C.divider}` }}>
                {curCat.svcs.map((s, i) => (
                  <div key={s.name} style={{ borderBottom: `1px solid ${C.divider}`, padding: "22px 0", display: "grid", gridTemplateColumns: "40px 1fr auto", alignItems: "start", gap: 16 }}>
                    <span style={{ ...monoFont, fontSize: 11, color: C.rust, paddingTop: 3 }}>{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 600, color: C.ink, marginBottom: 4 }}>{s.name}</h3>
                      <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.65 }}>{s.desc}</p>
                    </div>
                    <button onClick={() => go("contact")}
                      style={{ ...monoFont, fontSize: 11, color: C.rust, display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap", paddingTop: 3 }}
                      className="hover:opacity-70 transition-opacity uppercase tracking-wide">
                      Request <ArrowUpRight size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── why us ───────────────────────────────────────────────── */}
      <section id="why-us" style={{ background: C.dark, padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-16 items-end mb-16">
            <div>
              <Label>Why Sah Dams</Label>
              <h2 style={{ ...displayFont, fontSize: 52, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.025em", color: "white" }}>
                Built on What<br /><em style={{ color: C.rust }}>We Promise</em>
              </h2>
            </div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 16, lineHeight: 1.75, paddingBottom: 4 }}>
              Six reasons customers across Lagos have used us for over a decade and call us back every time.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px why-grid" style={{ border: `1px solid rgba(255,255,255,0.06)` }}>
            {whyUs.map((w, i) => {
              const Ic = w.Icon;
              return (
                <div key={w.title} style={{ padding: "36px 32px", borderRight: i % 3 !== 2 ? "1px solid rgba(255,255,255,0.06)" : "none", borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none" }}
                  className="group hover:bg-white/[0.03] transition-colors">
                  <Ic size={22} style={{ color: C.rust, marginBottom: 18 }} />
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: "white", marginBottom: 8 }}>{w.title}</h3>
                  <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.4)", lineHeight: 1.7 }}>{w.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── how it works ─────────────────────────────────────────── */}
      <section id="how-it-works" style={{ padding: "96px 0", borderBottom: `1px solid ${C.divider}` }}>
        <div className="max-w-7xl mx-auto px-5">
          <Label>The Process</Label>
          <h2 style={{ ...displayFont, fontSize: 52, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.025em", color: C.ink, marginBottom: 64 }}>
            From First Call<br />to Warranty
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-0 process-grid" style={{ borderTop: `1px solid ${C.divider}` }}>
            {process.map((p, i) => (
              <div key={p.n} style={{ borderRight: `1px solid ${C.divider}`, padding: "32px 24px", position: "relative" }}>
                <div style={{ ...monoFont, fontSize: 40, fontWeight: 600, color: C.warm, lineHeight: 1, marginBottom: 20, letterSpacing: "-0.03em" }}>{p.n}</div>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 8, lineHeight: 1.4 }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>{p.desc}</p>
                {i < process.length - 1 && (
                  <ArrowRight size={14} style={{ position: "absolute", top: 44, right: -7, color: C.rust, zIndex: 1, background: C.paper, padding: "0 2px" }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── pricing ──────────────────────────────────────────────── */}
      <section id="pricing" style={{ background: C.warm, padding: "96px 0" }}>
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-14">
            <Label>Maintenance Plans</Label>
            <h2 style={{ ...displayFont, fontSize: 52, fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.025em", color: C.ink, marginBottom: 12 }}>
              Keep Problems Out
            </h2>
            <p style={{ color: C.muted, fontSize: 16, maxWidth: 480, margin: "0 auto" }}>
              Recurring maintenance costs less than emergency repairs. Our plans put a licensed technician on your property before faults start.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 pricing-grid">
            {plans.map(p => (
              <div key={p.label} style={{
                background: p.popular ? C.dark : C.paper,
                border: p.popular ? `1.5px solid ${C.rust}` : `1px solid ${C.divider}`,
                borderRadius: 10, padding: "36px 28px", display: "flex", flexDirection: "column", position: "relative"
              }}>
                {p.popular && (
                  <div style={{ ...monoFont, position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)", background: C.rust, color: "white", fontSize: 10, padding: "3px 12px", borderRadius: 4, letterSpacing: "0.12em", whiteSpace: "nowrap" }} className="uppercase">
                    Most Popular
                  </div>
                )}
                <div style={{ marginBottom: 24 }}>
                  <div style={{ ...monoFont, fontSize: 11, color: p.popular ? "rgba(255,255,255,0.4)" : C.muted, letterSpacing: "0.1em", marginBottom: 10 }} className="uppercase">{p.label}</div>
                  <div style={{ ...displayFont, fontSize: 42, fontWeight: 900, color: p.popular ? "white" : C.ink, lineHeight: 1 }}>{p.price}</div>
                  <div style={{ ...monoFont, fontSize: 11, color: p.popular ? "rgba(255,255,255,0.35)" : C.muted, marginTop: 4 }}>{p.period}</div>
                </div>
                <ul style={{ flex: 1, marginBottom: 28, display: "flex", flexDirection: "column", gap: 10 }}>
                  {p.features.map(f => (
                    <li key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 13.5, color: p.popular ? "rgba(255,255,255,0.6)" : C.muted }}>
                      <CheckCircle size={14} style={{ color: C.rust, marginTop: 1.5, flexShrink: 0 }} /> {f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => go("contact")}
                  style={{
                    width: "100%", padding: "13px 0", borderRadius: 6, fontWeight: 600, fontSize: 14,
                    background: p.popular ? C.rust : "transparent",
                    color: p.popular ? "white" : C.rust,
                    border: p.popular ? "none" : `1.5px solid ${C.rust}`,
                  }}
                  className="hover:opacity-85 transition-opacity">
                  Get This Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── gallery ──────────────────────────────────────────────── */}
      <section id="gallery" style={{ padding: "96px 0", borderTop: `1px solid ${C.divider}` }}>
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-end justify-between mb-12 gallery-header">
            <div>
              <Label>Before and After</Label>
              <h2 style={{ ...displayFont, fontSize: 52, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.025em", color: C.ink }}>
                The Work Speaks
              </h2>
            </div>
            <p style={{ color: C.muted, fontSize: 14, maxWidth: 260, textAlign: "right", paddingBottom: 4 }}>Drag the slider to compare before and after on each project.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 gallery-grid">
            {gallery.map((item, i) => (
              <div key={i} style={{ borderRadius: 8, overflow: "hidden", border: `1px solid ${C.divider}` }}>
                <div className="relative select-none" style={{ height: 240 }}>
                  <img src={item.before} alt={`Before: ${item.label}`} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliders[i]}% 0 0)` }}>
                    <img src={item.after} alt={`After: ${item.label}`} className="w-full h-full object-cover" />
                  </div>
                  {/* handle */}
                  <div style={{ position: "absolute", top: 0, bottom: 0, left: `${sliders[i]}%`, width: 2, background: "white", transform: "translateX(-50%)", pointerEvents: "none" }}>
                    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 28, height: 28, borderRadius: "50%", background: "white", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
                      <ChevronLeft size={8} style={{ color: C.ink }} /><ChevronRight size={8} style={{ color: C.ink }} />
                    </div>
                  </div>
                  {/* labels */}
                  <div style={{ ...monoFont, position: "absolute", bottom: 8, left: 8, fontSize: 10, background: "rgba(17,16,9,0.7)", color: "rgba(255,255,255,0.6)", padding: "3px 8px", borderRadius: 3 }}>BEFORE</div>
                  <div style={{ ...monoFont, position: "absolute", bottom: 8, right: 8, fontSize: 10, background: C.rust, color: "white", padding: "3px 8px", borderRadius: 3 }}>AFTER</div>
                  <input type="range" min={5} max={95} value={sliders[i]} onChange={e => setSliders(s => ({ ...s, [i]: +e.target.value }))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize" />
                </div>
                <div style={{ padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: C.ink }}>{item.label}</span>
                  <span style={{ ...monoFont, fontSize: 11, color: C.muted }}>{item.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── testimonials ─────────────────────────────────────────── */}
      <section style={{ background: C.dark, padding: "96px 0" }}>
        <div className="max-w-4xl mx-auto px-5">
          <div className="text-center mb-14">
            <Label>Customer Feedback</Label>
            <h2 style={{ ...displayFont, fontSize: 52, fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.025em", color: "white" }}>
              What Lagos Says
            </h2>
          </div>

          {testimonials.map((t, i) => (
            <div key={i} style={{ display: i === tIdx ? "block" : "none" }}>
              <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto" }}>
                <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 28 }}>
                  {Array.from({ length: 5 }).map((_, j) => (
                    <svg key={j} width={16} height={16} viewBox="0 0 16 16" fill={C.rust}><path d="M8 1l1.854 3.753 4.146.602-3 2.925.708 4.12L8 10.25l-3.708 1.95.708-4.12-3-2.925 4.146-.602z"/></svg>
                  ))}
                </div>
                <blockquote style={{ ...displayFont, fontSize: 26, fontWeight: 400, fontStyle: "italic", color: "white", lineHeight: 1.5, marginBottom: 28 }}>
                  "{t.text}"
                </blockquote>
                <div style={{ ...monoFont, fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em" }} className="uppercase">
                  {t.name} · {t.area} · {t.svc}
                </div>
              </div>
            </div>
          ))}

          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 40 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTIdx(i)}
                style={{ height: 2, borderRadius: 2, transition: "all 0.3s", background: i === tIdx ? C.rust : "rgba(255,255,255,0.2)", width: i === tIdx ? 32 : 10 }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 16 }}>
            <button onClick={() => setTIdx(i => (i - 1 + testimonials.length) % testimonials.length)}
              style={{ width: 38, height: 38, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}
              className="hover:border-white/30 transition-colors">
              <ChevronLeft size={16} style={{ color: "rgba(255,255,255,0.5)" }} />
            </button>
            <button onClick={() => setTIdx(i => (i + 1) % testimonials.length)}
              style={{ width: 38, height: 38, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}
              className="hover:border-white/30 transition-colors">
              <ChevronRight size={16} style={{ color: "rgba(255,255,255,0.5)" }} />
            </button>
          </div>
        </div>
      </section>

      {/* ── service areas ────────────────────────────────────────── */}
      <section id="service-areas" style={{ padding: "96px 0", borderBottom: `1px solid ${C.divider}` }}>
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-16 items-start areas-grid">
          <div>
            <Label>Where We Work</Label>
            <h2 style={{ ...displayFont, fontSize: 52, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.025em", color: C.ink, marginBottom: 16 }}>
              Lagos Covered
            </h2>
            <p style={{ color: C.muted, fontSize: 15.5, lineHeight: 1.75, marginBottom: 32 }}>
              We cover Lagos Island, the Lekki corridor, and most of the mainland. Not sure if we reach you? Call — if it is in Lagos, we will almost certainly get there.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
              {areas.map(a => (
                <span key={a} style={{ padding: "6px 12px", border: `1px solid ${C.divider}`, borderRadius: 4, fontSize: 13, color: C.muted, background: C.warm }}>
                  {a}
                </span>
              ))}
            </div>
            <div style={{ padding: "20px 24px", border: `1px solid ${C.divider}`, borderRadius: 8, background: C.warm }}>
              <p style={{ fontWeight: 600, fontSize: 14, color: C.ink, marginBottom: 4 }}>Not on the list?</p>
              <p style={{ fontSize: 13.5, color: C.muted, marginBottom: 12 }}>Call us. We regularly take jobs outside our standard areas for larger projects and existing customers.</p>
              <a href={`tel:${PHONE}`} style={{ ...monoFont, fontSize: 12, color: C.rust, display: "flex", alignItems: "center", gap: 6 }}
                className="hover:opacity-75 transition-opacity">
                <Phone size={13} /> {PHONE}
              </a>
            </div>
          </div>

          <div style={{ borderRadius: 8, overflow: "hidden", border: `1px solid ${C.divider}`, height: 380 }}>
            <iframe
              title="Sah Dams Plumbing Solution on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.3!2d3.5179!3d6.4471!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjYnNDkuNiJOIDPCsDMxJzA0LjQiRQ!5e0!3m2!1sen!2sng!4v1"
              className="w-full h-full grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section style={{ background: C.warm, padding: "96px 0" }}>
        <div className="max-w-3xl mx-auto px-5">
          <div className="text-center mb-12">
            <Label>Common Questions</Label>
            <h2 style={{ ...displayFont, fontSize: 52, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.025em", color: C.ink }}>
              Straight Answers
            </h2>
          </div>

          <div>
            {faqs.map((f, i) => (
              <div key={i} style={{ borderTop: `1px solid ${C.divider}` }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", textAlign: "left", gap: 16 }}>
                  <span style={{ fontSize: 15, fontWeight: 500, color: C.ink, lineHeight: 1.5 }}>{f.q}</span>
                  {openFaq === i
                    ? <Minus size={16} style={{ color: C.rust, flexShrink: 0 }} />
                    : <Plus size={16} style={{ color: C.muted, flexShrink: 0 }} />}
                </button>
                {openFaq === i && (
                  <p style={{ fontSize: 14.5, color: C.muted, lineHeight: 1.75, paddingBottom: 20 }}>{f.a}</p>
                )}
              </div>
            ))}
            <div style={{ borderTop: `1px solid ${C.divider}` }} />
          </div>
        </div>
      </section>

      {/* ── tips ─────────────────────────────────────────────────── */}
      <section style={{ padding: "96px 0", borderTop: `1px solid ${C.divider}` }}>
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-end justify-between mb-10">
            <div>
              <Label>Plumbing Tips</Label>
              <h2 style={{ ...displayFont, fontSize: 42, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.02em", color: C.ink }}>Worth Knowing Before You Call</h2>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-5 tips-grid">
            {[
              { tag: "Boreholes",   title: "Why Your Borehole Pump Loses Pressure Over Time",              body: "Pressure drop usually comes from three things: a worn impeller, a water table shift, or a leaking foot valve. Here is how to identify which one before calling anyone." },
              { tag: "Maintenance", title: "How to Stop a Dripping Tap Before It Becomes a Flood",          body: "A dripping tap wastes around 15 litres a day. The fix is usually a worn washer or O-ring. Here is what to inspect before calling a plumber." },
              { tag: "Water Quality", title: "When to Clean Your Overhead Tank and What Happens If You Don't", body: "Lagos water carries sediment and bacteria. Tanks should be cleaned at least every six months. We explain the signs yours is overdue." },
            ].map(p => (
              <div key={p.title} style={{ borderTop: `3px solid ${C.divider}`, paddingTop: 20 }} className="group cursor-pointer">
                <div style={{ ...monoFont, fontSize: 10, color: C.rust, letterSpacing: "0.12em", marginBottom: 12 }} className="uppercase">{p.tag}</div>
                <h3 style={{ fontSize: 15.5, fontWeight: 600, color: C.ink, lineHeight: 1.45, marginBottom: 10 }}
                  className="group-hover:text-rust transition-colors">{p.title}</h3>
                <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.7 }}>{p.body}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 14, ...monoFont, fontSize: 11, color: C.rust }} className="uppercase tracking-wide">
                  Read More <ArrowUpRight size={12} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── quote form ───────────────────────────────────────────── */}
      <section id="contact" style={{ background: C.dark, padding: "96px 0" }}>
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-5 gap-16 contact-grid">
          {/* left */}
          <div className="lg:col-span-2">
            <Label>Book a Job</Label>
            <h2 style={{ ...displayFont, fontSize: 48, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.025em", color: "white", marginBottom: 16 }}>
              Get a Free<br /><em style={{ color: C.rust }}>Quote</em>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 15, lineHeight: 1.75, marginBottom: 36 }}>
              Fill in the form. We call back within 30 minutes during business hours to confirm details and schedule the inspection.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { Icon: Phone, label: "Phone", val: PHONE, href: `tel:${PHONE}` },
                { Icon: MessageCircle, label: "WhatsApp", val: "Message us directly", href: WA_LINK },
                { Icon: Mail, label: "Email", val: EMAIL, href: `mailto:${EMAIL}` },
                { Icon: MapPin, label: "Address", val: ADDRESS, href: undefined },
              ].map(r => {
                const Ic = r.Icon;
                return (
                  <div key={r.label} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <Ic size={15} style={{ color: C.rust, marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <div style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", marginBottom: 3 }} className="uppercase">{r.label}</div>
                      {r.href
                        ? <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                            style={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }} className="hover:text-white transition-colors">{r.val}</a>
                        : <span style={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }}>{r.val}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div style={{ border: "1px solid rgba(192,78,24,0.3)", borderRadius: 10, padding: "56px 40px", textAlign: "center", background: "rgba(192,78,24,0.06)" }}>
                <CheckCircle size={40} style={{ color: C.rust, margin: "0 auto 20px" }} />
                <h3 style={{ ...displayFont, fontSize: 28, fontWeight: 900, color: "white", marginBottom: 8 }}>Quote Request Received</h3>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 15 }}>We will call back within 30 minutes. For urgent work, call {PHONE} directly.</p>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {/* field helper */}
                {([
                  { key: "name",    label: "Full Name",      type: "text",  placeholder: "Chidinma Okafor",         half: true },
                  { key: "phone",   label: "Phone Number",   type: "tel",   placeholder: "+234 801 000 0000",       half: true },
                  { key: "whatsapp",label: "WhatsApp",       type: "tel",   placeholder: "Same as phone? Leave blank", half: true },
                  { key: "service", label: "Service",        type: "select",placeholder: "",                        half: true },
                  { key: "address", label: "Address or Area",type: "text",  placeholder: "12 Admiralty Way, Lekki Phase 1", half: false },
                ] as { key: string; label: string; type: string; placeholder: string; half: boolean }[]).map(f => {
                  const fieldStyle = {
                    width: "100%", padding: "13px 16px", borderRadius: 6, fontSize: 14,
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                    color: "white", outline: "none", transition: "border-color 0.15s",
                  };
                  const labelStyle = { ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", display: "block", marginBottom: 6 };
                  return (
                    <div key={f.key}>
                      <label style={labelStyle} className="uppercase">{f.label}</label>
                      {f.type === "select"
                        ? <select value={form.service} onChange={e => setForm(d => ({ ...d, service: e.target.value }))}
                            style={{ ...fieldStyle, appearance: "none" }}
                            onFocus={e => (e.target.style.borderColor = C.rust)}
                            onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}>
                            <option value="">Select a service</option>
                            {cats.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                          </select>
                        : <input type={f.type} value={form[f.key as keyof typeof form] as string}
                            onChange={e => setForm(d => ({ ...d, [f.key]: e.target.value }))}
                            placeholder={f.placeholder} style={fieldStyle}
                            onFocus={e => (e.target.style.borderColor = C.rust)}
                            onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.1)")} />}
                      {errs[f.key] && <p style={{ fontSize: 12, color: "#F87171", marginTop: 4 }}>{errs[f.key]}</p>}
                    </div>
                  );
                })}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }} className="uppercase">Urgency</label>
                    <select value={form.urgency} onChange={e => setForm(d => ({ ...d, urgency: e.target.value }))}
                      style={{ width: "100%", padding: "13px 16px", borderRadius: 6, fontSize: 14, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", outline: "none", appearance: "none" }}>
                      <option value="standard">Standard (within 48 hours)</option>
                      <option value="urgent">Urgent (same day)</option>
                      <option value="emergency">Emergency (right now)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }} className="uppercase">Preferred Date</label>
                    <input type="date" value={form.date} onChange={e => setForm(d => ({ ...d, date: e.target.value }))}
                      style={{ width: "100%", padding: "13px 16px", borderRadius: 6, fontSize: 14, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", outline: "none", colorScheme: "dark" }} />
                  </div>
                </div>

                <div>
                  <label style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }} className="uppercase">Describe the Problem</label>
                  <textarea rows={4} value={form.description} onChange={e => setForm(d => ({ ...d, description: e.target.value }))}
                    placeholder="Tell us what is happening. The more detail, the better we can prepare."
                    style={{ width: "100%", padding: "13px 16px", borderRadius: 6, fontSize: 14, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", outline: "none", resize: "none" }}
                    onFocus={e => (e.target.style.borderColor = C.rust)}
                    onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.1)")} />
                </div>

                <button type="submit"
                  style={{ width: "100%", padding: "15px 0", background: C.rust, color: "white", fontWeight: 700, fontSize: 15, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
                  className="hover:opacity-90 transition-opacity">
                  <Send size={16} /> Submit Quote Request
                </button>
                <p style={{ ...monoFont, textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: "0.05em" }}>
                  We call back within 30 minutes Mon to Sat 7am to 8pm · Emergency: {PHONE}
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── footer ───────────────────────────────────────────────── */}
      <footer style={{ background: "#0B0A07", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-7xl mx-auto px-5 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, background: C.rust, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Droplets size={16} color="white" />
              </div>
              <div>
                <div style={{ ...displayFont, fontSize: 15, fontWeight: 900, color: "white", letterSpacing: "-0.01em" }}>SAH DAMS</div>
                <div style={{ ...monoFont, fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: "0.14em" }}>PLUMBING SOLUTION</div>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.35)", lineHeight: 1.75, marginBottom: 16 }}>
              Lagos-based plumbing and water systems specialists. Licensed, insured, and on call 24/7.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" style={{ width: 32, height: 32, borderRadius: 6, border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }} className="hover:border-white/20 transition-colors">
                  <Icon size={14} style={{ color: "rgba(255,255,255,0.35)" }} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", marginBottom: 14 }} className="uppercase">Services</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {cats.map(c => (
                <button key={c.id} onClick={() => { setActiveCat(c.id); go("services"); }}
                  style={{ fontSize: 13.5, color: "rgba(255,255,255,0.4)", textAlign: "left" }}
                  className="hover:text-white transition-colors">
                  {c.label} Plumbing
                </button>
              ))}
            </div>
          </div>

          <div>
            <p style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", marginBottom: 14 }} className="uppercase">Company</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {[["Why Choose Us","why-us"],["How It Works","how-it-works"],["Pricing Plans","pricing"],["Service Areas","service-areas"],["Get a Quote","contact"]].map(([l,id]) => (
                <button key={id} onClick={() => go(id)} style={{ fontSize: 13.5, color: "rgba(255,255,255,0.4)", textAlign: "left" }} className="hover:text-white transition-colors">{l}</button>
              ))}
            </div>
          </div>

          <div>
            <p style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", marginBottom: 14 }} className="uppercase">Contact</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { Icon: Phone, text: PHONE, href: `tel:${PHONE}` },
                { Icon: MessageCircle, text: "WhatsApp", href: WA_LINK },
                { Icon: Mail, text: EMAIL, href: `mailto:${EMAIL}` },
                { Icon: MapPin, text: ADDRESS, href: undefined },
                { Icon: Clock, text: "Mon to Sat 7am to 8pm · Emergency 24/7", href: undefined },
              ].map((r, i) => {
                const Ic = r.Icon;
                return (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <Ic size={13} style={{ color: C.rust, marginTop: 1.5, flexShrink: 0 }} />
                    {r.href
                      ? <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                          style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }} className="hover:text-white transition-colors">{r.text}</a>
                      : <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>{r.text}</span>}
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 20 }}>
              <div style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.3)", marginBottom: 8 }} className="uppercase tracking-widest">Newsletter</div>
              <div style={{ display: "flex" }}>
                <input type="email" placeholder="your@email.com"
                  style={{ flex: 1, padding: "10px 12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRight: "none", borderRadius: "6px 0 0 6px", fontSize: 13, color: "white", outline: "none" }} />
                <button style={{ padding: "10px 14px", background: C.rust, color: "white", fontSize: 13, fontWeight: 600, borderRadius: "0 6px 6px 0" }} className="hover:opacity-90 transition-opacity">Join</button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)", padding: "18px 0" }}>
          <div className="max-w-7xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span style={{ ...monoFont, fontSize: 11, color: "rgba(255,255,255,0.2)" }}>© {new Date().getFullYear()} Sah Dams Plumbing Solution Ltd. All rights reserved.</span>
            <span style={{ ...monoFont, fontSize: 11, color: "rgba(255,255,255,0.2)" }}>COREN Registered · Licensed and Insured · Lagos, Nigeria</span>
          </div>
        </div>
      </footer>

      {/* ── floating chat ────────────────────────────────────────── */}
      <div className="fixed bottom-24 right-4 z-50 lg:bottom-6 flex flex-col items-end gap-3">
        {chatOpen && (
          <div style={{ width: 288, borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", background: C.dark, boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
            <div style={{ padding: "14px 16px", background: C.rust, display: "flex", alignItems: "center", gap: 10 }}>
              <MessageCircle size={18} color="white" />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13.5, fontWeight: 600, color: "white" }}>Sah Dams Support</p>
                <p style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.6)" }}>Usually replies in minutes</p>
              </div>
              <button onClick={() => setChatOpen(false)}><X size={16} color="rgba(255,255,255,0.7)" /></button>
            </div>
            <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "4px 12px 12px 12px", padding: "12px 14px", fontSize: 13.5, color: "rgba(255,255,255,0.8)", lineHeight: 1.6 }}>
                Hi! Need a plumber fast? Tell us what is happening and we will get someone to you.
              </div>
              <a href={WA_LINK} target="_blank" rel="noreferrer"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "11px 0", background: "#16A34A", borderRadius: 8, fontSize: 13.5, fontWeight: 600, color: "white" }}
                className="hover:opacity-90 transition-opacity">
                <MessageCircle size={15} /> Open in WhatsApp
              </a>
              <a href={`tel:${PHONE}`}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "11px 0", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, fontSize: 13.5, fontWeight: 600, color: "rgba(255,255,255,0.75)" }}
                className="hover:border-white/25 transition-colors">
                <Phone size={15} /> Call {PHONE}
              </a>
            </div>
          </div>
        )}
        <button onClick={() => setChatOpen(o => !o)}
          style={{ width: 52, height: 52, borderRadius: "50%", background: C.rust, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(192,78,24,0.5)" }}
          className="hover:opacity-90 transition-opacity">
          {chatOpen ? <X size={20} color="white" /> : <MessageCircle size={20} color="white" />}
        </button>
      </div>

      {/* ── mobile sticky CTA ────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden flex" style={{ background: C.dark, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <a href={`tel:${PHONE}`} className="flex-1 flex flex-col items-center justify-center py-3 gap-1" style={{ borderRight: "1px solid rgba(255,255,255,0.06)" }}>
          <Phone size={17} style={{ color: C.rust }} />
          <span style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.4)" }}>Call</span>
        </a>
        <a href={WA_LINK} target="_blank" rel="noreferrer" className="flex-1 flex flex-col items-center justify-center py-3 gap-1" style={{ borderRight: "1px solid rgba(255,255,255,0.06)" }}>
          <MessageCircle size={17} style={{ color: "#4ADE80" }} />
          <span style={{ ...monoFont, fontSize: 10, color: "rgba(255,255,255,0.4)" }}>WhatsApp</span>
        </a>
        <button onClick={() => go("contact")} className="flex-1 flex flex-col items-center justify-center py-3 gap-1" style={{ background: C.rust }}>
          <Wrench size={17} style={{ color: "white" }} />
          <span style={{ ...monoFont, fontSize: 10, color: "white", fontWeight: 600 }}>Quote</span>
        </button>
      </div>

      {/* ── global styles ────────────────────────────────────────── */}
      <style>{`
        @keyframes kbz { from { transform: scale(1.06); } to { transform: scale(1); } }
        * { scrollbar-width: none; -ms-overflow-style: none; box-sizing: border-box; }
        *::-webkit-scrollbar { display: none; }
        ::selection { background: rgba(192,78,24,0.25); }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.2); }
        select option { background: #111009; color: white; }

        /* ── Mobile responsiveness ─────────────────────────────── */
        @media (max-width: 767px) {
          /* Utility bar */
          .util-bar-email { display: none !important; }

          /* Hero */
          #hero { min-height: 100svh !important; }
          #hero h1 { font-size: 2.6rem !important; letter-spacing: -0.02em !important; }
          #hero p { font-size: 15px !important; }
          #hero .hero-cta { flex-direction: column !important; gap: 10px !important; }
          #hero .hero-cta a, #hero .hero-cta button { width: 100% !important; justify-content: center !important; }

          /* Stats */
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .stats-grid > div { padding: 24px 16px !important; }
          .stats-grid span:first-child { font-size: 2.5rem !important; }

          /* Services */
          #services { padding: 56px 0 !important; }
          #services .services-layout { grid-template-columns: 1fr !important; gap: 32px !important; }
          #services h2 { font-size: 2rem !important; }
          #services .cat-buttons { display: flex !important; flex-wrap: wrap !important; gap: 8px !important; }
          #services .cat-buttons button { flex: 0 0 auto !important; padding: 8px 12px !important; font-size: 13px !important; }

          /* Why Us */
          #why-us { padding: 56px 0 !important; }
          #why-us h2 { font-size: 2.2rem !important; }
          #why-us .why-grid { grid-template-columns: 1fr !important; }
          #why-us .why-grid > div { padding: 24px 20px !important; border-right: none !important; }

          /* How it works */
          #how-it-works { padding: 56px 0 !important; }
          #how-it-works h2 { font-size: 2.2rem !important; margin-bottom: 36px !important; }
          #how-it-works .process-grid { grid-template-columns: 1fr !important; }
          #how-it-works .process-grid > div { border-right: none !important; border-bottom: 1px solid rgba(22,19,14,0.1) !important; padding: 24px 16px !important; }

          /* Pricing */
          #pricing { padding: 56px 0 !important; }
          #pricing h2 { font-size: 2.2rem !important; }
          #pricing .pricing-grid { grid-template-columns: 1fr !important; gap: 16px !important; }

          /* Gallery */
          #gallery { padding: 56px 0 !important; }
          #gallery h2 { font-size: 2.2rem !important; }
          #gallery .gallery-header { flex-direction: column !important; align-items: flex-start !important; gap: 8px !important; }
          #gallery .gallery-header p { text-align: left !important; }
          #gallery .gallery-grid { grid-template-columns: 1fr !important; gap: 16px !important; }

          /* Testimonials */
          .testimonials-section blockquote { font-size: 1.2rem !important; }

          /* Service areas */
          #service-areas { padding: 56px 0 !important; }
          #service-areas h2 { font-size: 2.2rem !important; }
          #service-areas .areas-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          #service-areas iframe { height: 260px !important; }

          /* FAQ */
          .faq-section { padding: 56px 0 !important; }
          .faq-section h2 { font-size: 2.2rem !important; }

          /* Tips */
          .tips-section { padding: 56px 0 !important; }
          .tips-section h2 { font-size: 1.8rem !important; }
          .tips-grid { grid-template-columns: 1fr !important; gap: 28px !important; }

          /* Contact */
          #contact { padding: 56px 0 !important; }
          #contact h2 { font-size: 2.2rem !important; }
          #contact .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }

          /* Footer */
          footer .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          footer .footer-bottom { flex-direction: column !important; text-align: center !important; gap: 6px !important; }
        }

        @media (min-width: 768px) and (max-width: 1023px) {
          /* Tablet tweaks */
          #hero h1 { font-size: 3.5rem !important; }
          #why-us .why-grid { grid-template-columns: 1fr 1fr !important; }
          #why-us .why-grid > div:nth-child(2n) { border-right: none !important; }
          #how-it-works .process-grid { grid-template-columns: 1fr 1fr !important; }
          #how-it-works .process-grid > div:nth-child(2n) { border-right: none !important; }
          #contact .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }

        /* Prevent horizontal overflow everywhere */
        body { overflow-x: hidden; }
        img { max-width: 100%; height: auto; }
        .max-w-7xl, .max-w-6xl, .max-w-5xl, .max-w-4xl, .max-w-3xl {
          width: 100%;
          padding-left: max(16px, env(safe-area-inset-left));
          padding-right: max(16px, env(safe-area-inset-right));
        }
      `}</style>
    </div>
  );
}
