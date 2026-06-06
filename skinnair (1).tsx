import React, { useState, useEffect } from 'react';
import {
  Phone, Calendar, ShoppingBag, User, Menu, X, ArrowRight,
  Star, ShieldCheck, MapPin, Instagram, Linkedin, Clock,
  CheckCircle2, Trash2, Package, ChevronRight, Sparkles, Zap,
  Stethoscope, MessageCircle, Award, TrendingUp, Heart, ChevronDown
} from 'lucide-react';

// Firebase Imports
import { initializeApp } from 'firebase/app';
import {
  getFirestore, collection, addDoc, onSnapshot, serverTimestamp
} from 'firebase/firestore';
import {
  getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged
} from 'firebase/auth';

const firebaseConfig = JSON.parse(__firebase_config);
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'skinnair-drpravin-v1';

// ─── BRAND CONSTANTS ─────────────────────────────────────────────────────────
const CLINIC = {
  name: "Dr. Dayama's Skinnair",
  shortName: "SKINNAIR",
  doctor: "Dr. Pravin Dayama",
  phone: "+91 90498 84354",
  whatsapp: "919049884354",
  rating: "4.7",
  reviews: "3,629+",
  address: "Kaushalyam Building, Orange Corner,\nSuyog Colony, Sangamner,\nMaharashtra 422605",
  addressOneLine: "Kaushalyam Building, Orange Corner, Suyog Colony, Sangamner, Maharashtra 422605",
  instagram: "https://instagram.com/skinnair",
  tagline: "Maharashtra's Premier Dermatology & Laser Centre",
  established: "Trusted by Sangamner since years",
};

// ─── PRODUCTS ────────────────────────────────────────────────────────────────
const products = [
  { id: 'p1', name: 'Follicle Revive Serum', price: 1299, desc: 'Advanced Hair Density Treatment', cat: 'Hair' },
  { id: 'p2', name: 'Ceramide Complex', price: 999, desc: 'Medical Grade Skin Hydration', cat: 'Skin' },
  { id: 'p3', name: 'Retinol 0.5% Night', price: 1499, desc: 'Advanced Cellular Skin Repair', cat: 'Skin' },
  { id: 'p4', name: 'Scalp Detox Wash', price: 649, desc: 'Clinical Trichology Cleanser', cat: 'Hair' },
  { id: 'p5', name: 'Mineral SPF 50+', price: 549, desc: 'Zinc-based UVA/UVB Shield', cat: 'Skin' },
  { id: 'p6', name: 'Biotin+ Supplement', price: 849, desc: 'Dual Skin & Hair Vitality', cat: 'All' },
];

// ─── REVIEWS ─────────────────────────────────────────────────────────────────
const reviews = [
  { name: "Priya Kulkarni", location: "Sangamner", text: "Dr. Dayama is exceptional. My acne scars have reduced dramatically after just 3 laser sessions. Best dermatologist in Ahmednagar district.", stars: 5 },
  { name: "Rahul Shinde", location: "Nashik", text: "I traveled from Nashik specifically for Dr. Dayama's hair restoration treatment. The results after PRP sessions are beyond my expectations.", stars: 5 },
  { name: "Anjali Patil", location: "Pune", text: "World-class laser hair removal facility. Dr. Dayama personally attends every appointment. The clinic feels premium yet approachable.", stars: 5 },
  { name: "Vikram Desai", location: "Ahmednagar", text: "Treated my psoriasis after years of failed attempts elsewhere. Dr. Dayama's approach is methodical and genuinely caring.", stars: 5 },
];

// ─── FAQS ─────────────────────────────────────────────────────────────────────
const faqs = [
  { q: "Does Dr. Pravin Dayama personally attend every patient?", a: "Yes — this is one of our core commitments. Dr. Dayama personally consults, diagnoses, and oversees every treatment. You will never be handed off to a junior doctor or technician without supervision." },
  { q: "What laser technologies are available at Skinnair?", a: "We house all major laser platforms under one roof: Nd:YAG for hair removal on darker skin tones, Diode laser, Fractional CO₂ for resurfacing, Q-Switch for pigmentation and tattoo removal, and PRP systems for hair restoration." },
  { q: "Is Skinnair suitable for hair restoration on a bald scalp?", a: "Absolutely. Hair restoration is one of our specialisations. Depending on your grade of hair loss, Dr. Dayama recommends a customised protocol involving PRP, Mesotherapy, low-level laser therapy (LLLT), or advanced topical combinations." },
  { q: "How do I book an appointment?", a: "You can call or WhatsApp us directly at +91 90498 84354, use the booking form on this website, or walk in to our clinic in Sangamner. We offer flexible appointment slots including early mornings." },
  { q: "Is the clinic accessible from Nashik, Pune, or Aurangabad?", a: "Yes. Sangamner is well-connected via NH-160. Patients regularly travel from Nashik (≈75 km), Pune (≈130 km), and Aurangabad (≈110 km) for consultations and procedures." },
];

// ─── SERVICES ─────────────────────────────────────────────────────────────────
const skinServices = [
  "Acne & Acne Scar Treatment",
  "Eczema, Psoriasis & Chronic Skin Conditions",
  "Pigmentation, Melasma & Uneven Tone",
  "Skin Cancer Screening & Biopsy",
  "Chemical Peels & Skin Brightening",
  "Anti-Ageing & Rejuvenation Treatments",
  "Wart, Mole & Tag Removal",
  "Vitiligo Management",
];
const hairServices = [
  "Pattern Baldness (Male & Female) Diagnosis",
  "PRP — Platelet Rich Plasma Hair Treatment",
  "Mesotherapy for Hair Growth",
  "Scalp Health & Dandruff Therapy",
  "Hair Growth on Bald Scalp (Non-Surgical)",
  "Low Level Laser Therapy (LLLT)",
  "Alopecia Areata Management",
  "Trichoscopy & Scalp Analysis",
];
const laserServices = [
  { name: "Laser Hair Removal", desc: "Permanent reduction of unwanted hair on all body areas and skin tones using multi-platform technology.", icon: Sparkles },
  { name: "Fractional CO₂ Resurfacing", desc: "Targets acne scars, fine lines, and textural irregularities with precision skin resurfacing.", icon: Zap },
  { name: "Q-Switch Nd:YAG Laser", desc: "Gold-standard pigmentation correction, melasma, and tattoo removal treatment.", icon: Star },
  { name: "PRP Hair Restoration", desc: "Harness your own growth factors to stimulate dormant follicles and restore natural hair density.", icon: TrendingUp },
  { name: "Diode Laser", desc: "High-efficacy hair reduction for sensitive areas with built-in cooling for comfort.", icon: ShieldCheck },
  { name: "Laser Toning & Rejuvenation", desc: "Non-ablative skin brightening and collagen stimulation for glass-skin results.", icon: Heart },
];

// ═════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═════════════════════════════════════════════════════════════════════════════
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [cart, setCart] = useState([]);
  const [openFaq, setOpenFaq] = useState(null);
  const [bookingData, setBookingData] = useState({
    name: '', phone: '', email: '', concern: 'General Dermatology (Skin)', date: '', message: ''
  });

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else { await signInAnonymously(auth); }
      } catch (e) { console.error("Auth failed", e); }
    };
    initAuth();
    const unsub = onAuthStateChanged(auth, u => setUser(u));
    return () => unsub();
  }, []);

  const navigateTo = (page) => { setCurrentPage(page); window.scrollTo(0, 0); setIsMenuOpen(false); };
  const showNotification = (msg) => { setStatusMessage(msg); setTimeout(() => setStatusMessage(null), 4000); };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    try {
      await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'appointments'), {
        ...bookingData, timestamp: serverTimestamp(), status: 'pending', clinic: CLINIC.name
      });
      setBookingData({ name: '', phone: '', email: '', concern: 'General Dermatology (Skin)', date: '', message: '' });
      showNotification("✓ Consultation request received. We'll confirm shortly.");
    } catch { showNotification("Booking error. Please call us directly."); }
  };

  const addToCart = (product) => {
    setCart(prev => [...prev, { ...product, cartId: Math.random().toString(36).substr(2, 9) }]);
    showNotification(`${product.name} added to bag.`);
  };
  const removeFromCart = (cartId) => setCart(prev => prev.filter(i => i.cartId !== cartId));

  const handleCheckout = async () => {
    if (!user || cart.length === 0) return;
    try {
      await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'orders'), {
        items: cart, total: cart.reduce((s, i) => s + i.price, 0), timestamp: serverTimestamp(), status: 'processing'
      });
      setCart([]); setIsCartOpen(false);
      showNotification("✓ Order placed. We'll arrange delivery.");
    } catch { showNotification("Checkout error. Please try again."); }
  };

  // ─── WHATSAPP CTA ───────────────────────────────────────────────────────────
  const WhatsAppFloat = () => (
    <a
      href={`https://wa.me/${CLINIC.whatsapp}?text=Hello%20Dr.%20Dayama's%20Skinnair%2C%20I%20would%20like%20to%20book%20a%20consultation.`}
      target="_blank" rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-50 w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110"
      title="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );

  // ─── STICKY MOBILE BOOK BUTTON ──────────────────────────────────────────────
  const StickyMobileBook = () => (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-zinc-100 p-4 flex gap-3 shadow-2xl">
      <a
        href={`tel:${CLINIC.phone}`}
        className="flex-1 py-4 border-2 border-black text-black text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
      >
        <Phone size={14}/> Call Now
      </a>
      <button
        onClick={() => navigateTo('booking')}
        className="flex-2 flex-grow py-4 bg-black text-white text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
      >
        <Calendar size={14}/> Book Appointment
      </button>
    </div>
  );

  // ─── STAR RATING ─────────────────────────────────────────────────────────────
  const Stars = ({ count = 5 }) => (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-amber-400 text-amber-400"/>
      ))}
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────────
  // HOME PAGE
  // ─────────────────────────────────────────────────────────────────────────────
  const HomePage = () => (
    <div className="animate-in fade-in duration-700">

      {/* ── HERO ── */}
      <section className="relative pt-44 pb-28 px-6 text-center overflow-hidden">
        {/* Subtle grain texture background */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/60 to-white pointer-events-none"/>
        <div className="relative max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-200 bg-emerald-50 text-[10px] uppercase tracking-widest font-bold mb-8 text-emerald-700">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"/>
            Sangamner's No.1 Dermatology & Laser Centre
          </div>

          <h1 className="text-5xl md:text-8xl font-light tracking-tight mb-8 leading-[1.05]">
            Skin That Speaks.<br/>
            <span className="font-serif italic font-normal">Hair That Stays.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-zinc-500 text-lg md:text-xl mb-6">
            Under the personal care of <strong className="text-black font-semibold">Dr. Pravin Dayama</strong>, Maharashtra's trusted dermatologist — combining advanced laser technology with compassionate clinical medicine.
          </p>

          {/* Google Rating Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white border border-zinc-200 shadow-md rounded-full mb-10">
            <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <Stars />
            <span className="font-bold text-sm">{CLINIC.rating}★</span>
            <span className="text-zinc-400 text-xs">{CLINIC.reviews} Reviews</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigateTo('booking')} className="px-10 py-5 bg-black text-white flex items-center justify-center gap-3 hover:bg-zinc-800 transition-all shadow-xl text-sm font-medium">
              Book Consultation <ArrowRight size={18}/>
            </button>
            <a
              href={`https://wa.me/${CLINIC.whatsapp}?text=Hello%2C%20I%20want%20to%20book%20a%20consultation%20with%20Dr.%20Dayama.`}
              target="_blank" rel="noopener noreferrer"
              className="px-10 py-5 bg-emerald-500 text-white flex items-center justify-center gap-3 hover:bg-emerald-600 transition-all text-sm font-medium"
            >
              <MessageCircle size={18}/> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="py-10 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between items-center gap-8 text-center">
          {[
            { label: "Google Rating", value: "4.7★", sub: "Verified Reviews" },
            { label: "Total Reviews", value: "3,629+", sub: "Happy Patients" },
            { label: "Laser Technologies", value: "All Major", sub: "Under One Roof" },
            { label: "Personal Care", value: "Dr. Dayama", sub: "Attends Every Patient" },
            { label: "Location", value: "Sangamner", sub: "Maharashtra" },
          ].map((item, i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{item.label}</span>
              <span className="text-2xl font-bold">{item.value}</span>
              <span className="text-[10px] text-zinc-400">{item.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT DR. DAYAMA ── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 block mb-6">Meet Your Doctor</span>
            <h2 className="text-5xl font-light mb-6 leading-tight">
              Dr. Pravin Dayama<br/>
              <span className="font-serif italic text-zinc-500">MD Dermatology</span>
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Dr. Pravin Dayama is one of Maharashtra's most respected dermatologists, blending deep clinical expertise with the latest laser and cosmetic technologies. At Skinnair, he personally attends every patient — something increasingly rare in modern healthcare.
            </p>
            <p className="text-zinc-600 leading-relaxed mb-10">
              From treating chronic conditions like acne, eczema, and psoriasis to offering advanced laser hair removal, hair restoration on bald scalps, and cosmetic rejuvenation — Dr. Dayama's clinic is a true full-service dermatological centre, right in the heart of Sangamner.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-10">
              {[
                { stat: "4.7★", label: "Google Rating" },
                { stat: "3,629+", label: "Patient Reviews" },
                { stat: "All Lasers", label: "Under One Roof" },
                { stat: "100%", label: "Personal Consultations" },
              ].map((s, i) => (
                <div key={i} className="p-6 bg-zinc-50 border border-zinc-100">
                  <p className="text-3xl font-bold mb-1">{s.stat}</p>
                  <p className="text-xs text-zinc-400 uppercase tracking-widest font-bold">{s.label}</p>
                </div>
              ))}
            </div>
            <button onClick={() => navigateTo('doctors')} className="px-8 py-4 border-2 border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              Full Profile
            </button>
          </div>
          <div className="aspect-[4/5] bg-zinc-50 border border-zinc-100 flex flex-col items-center justify-center gap-4 text-zinc-300 relative overflow-hidden">
            <User size={80} strokeWidth={0.5}/>
            <span className="text-xs uppercase tracking-[0.3em] text-zinc-400">Dr. Pravin Dayama</span>
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm border border-zinc-200 p-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Personal Commitment</p>
              <p className="text-sm font-medium">"Every patient deserves the doctor's full attention — not an assistant."</p>
              <p className="text-[10px] text-zinc-400 mt-2">— Dr. Pravin Dayama</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="py-24 px-6 bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 block mb-4">What We Treat</span>
            <h2 className="text-5xl font-light">Complete Skin & Hair Care<br/><span className="font-serif italic">Under One Roof</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Medical Dermatology", items: ["Acne & Scar Treatment", "Eczema & Psoriasis", "Pigmentation & Melasma", "Skin Cancer Screening"], color: "bg-white", cta: "Explore Skin Care" },
              { icon: Zap, title: "Laser Treatments", items: ["Laser Hair Removal", "CO₂ Resurfacing", "Q-Switch Pigmentation", "Laser Toning"], color: "bg-black text-white", cta: "Explore Lasers" },
              { icon: TrendingUp, title: "Hair Restoration", items: ["PRP Hair Treatment", "Mesotherapy", "Hair on Bald Scalp", "Trichoscopy Analysis"], color: "bg-white", cta: "Explore Hair Care" },
            ].map((s, i) => (
              <div key={i} className={`p-10 border border-zinc-100 hover:shadow-xl transition-all group ${s.color}`}>
                <s.icon size={40} className={`mb-8 ${i === 1 ? 'text-zinc-400' : 'text-zinc-800'}`}/>
                <h3 className="text-2xl font-medium mb-6">{s.title}</h3>
                <ul className="space-y-3 mb-8">
                  {s.items.map((item, idx) => (
                    <li key={idx} className={`flex items-center gap-3 text-sm ${i === 1 ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${i === 1 ? 'bg-white' : 'bg-black'}`}/>
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigateTo('services')}
                  className={`text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 ${i === 1 ? 'text-white' : 'text-black'}`}
                >
                  {s.cta} <ArrowRight size={14}/>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GOOGLE REVIEWS ── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 block mb-4">Patient Testimonials</span>
              <h2 className="text-5xl font-light">What Patients<br/><span className="font-serif italic">Say About Us</span></h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-2">
              <Stars />
              <span className="text-4xl font-bold">4.7 / 5</span>
              <span className="text-zinc-400 text-sm">Based on {CLINIC.reviews} Google Reviews</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {reviews.map((r, i) => (
              <div key={i} className="p-10 bg-zinc-50 border border-zinc-100 hover:border-black transition-all">
                <Stars />
                <p className="text-zinc-700 leading-relaxed my-6 text-lg italic">"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{r.name}</p>
                    <p className="text-[10px] text-zinc-400 uppercase tracking-wider">{r.location}</p>
                  </div>
                  <svg viewBox="0 0 24 24" className="w-5 h-5 ml-auto" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a
              href="https://g.page/r/review"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:opacity-60 transition-all"
            >
              View All Google Reviews <ArrowRight size={14}/>
            </a>
          </div>
        </div>
      </section>

      {/* ── BEFORE & AFTER GALLERY PLACEHOLDER ── */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500 block mb-4">Results That Speak</span>
            <h2 className="text-5xl font-light">Before & After<br/><span className="font-serif italic text-zinc-400">Real Patient Results</span></h2>
            <p className="text-zinc-500 mt-4 text-sm">All results shown are from actual patients treated by Dr. Pravin Dayama.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {["Acne Scar Treatment", "Laser Hair Removal", "PRP Hair Restoration"].map((treatment, i) => (
              <div key={i} className="border border-zinc-800 overflow-hidden group">
                <div className="grid grid-cols-2">
                  <div className="aspect-[3/4] bg-zinc-900 flex flex-col items-center justify-center gap-2 border-r border-zinc-800">
                    <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-zinc-600">Before</span>
                    <User size={32} className="text-zinc-700"/>
                  </div>
                  <div className="aspect-[3/4] bg-zinc-800 flex flex-col items-center justify-center gap-2">
                    <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-zinc-500">After</span>
                    <Sparkles size={32} className="text-zinc-500"/>
                  </div>
                </div>
                <div className="p-6 bg-zinc-900">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{treatment}</p>
                  <p className="text-xs text-zinc-600 mt-1">Patient results. Individual results may vary.</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-zinc-600 text-xs mt-8">📸 Actual before/after photos coming soon — managed by clinic team</p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 block mb-4">Common Questions</span>
            <h2 className="text-5xl font-light">Frequently<br/><span className="font-serif italic">Asked Questions</span></h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-zinc-100 hover:border-zinc-300 transition-all">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-left gap-4"
                >
                  <span className="font-medium text-sm md:text-base">{faq.q}</span>
                  <ChevronDown size={18} className={`flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}/>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-zinc-500 text-sm leading-relaxed border-t border-zinc-50 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 px-6 bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 block mb-6">Ready to Begin?</span>
          <h2 className="text-5xl font-light mb-6">Start Your Skin &<br/><span className="font-serif italic">Hair Journey Today</span></h2>
          <p className="text-zinc-500 mb-10 max-w-lg mx-auto">
            Call, WhatsApp, or book online. Dr. Dayama personally handles every consultation in Sangamner, Maharashtra.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigateTo('booking')} className="px-10 py-5 bg-black text-white flex items-center justify-center gap-3 hover:bg-zinc-800 transition-all text-sm font-medium shadow-xl">
              Book Appointment <ArrowRight size={18}/>
            </button>
            <a
              href={`tel:${CLINIC.phone}`}
              className="px-10 py-5 border-2 border-black flex items-center justify-center gap-3 hover:bg-black hover:text-white transition-all text-sm font-medium"
            >
              <Phone size={18}/> {CLINIC.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ── PRODUCT PREVIEW ── */}
      <section className="py-24 px-6 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 block mb-3">Clinical Skincare</span>
              <h2 className="text-3xl font-light">The Prescription Shelf</h2>
            </div>
            <button onClick={() => navigateTo('pharmacy')} className="text-xs font-bold uppercase tracking-[0.2em] border-b border-black pb-1 hover:opacity-60 transition-all">
              Full Collection
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {products.slice(0, 3).map(p => (
              <div key={p.id} className="bg-white p-8 border border-zinc-100 flex flex-col group hover:shadow-xl hover:border-zinc-300 transition-all">
                <div className="aspect-square bg-zinc-50 mb-6 flex items-center justify-center text-zinc-200 group-hover:bg-zinc-100 transition-all">
                  <Package size={40} strokeWidth={0.5}/>
                </div>
                <div className="text-[8px] font-bold uppercase tracking-widest text-zinc-400 mb-2">{p.cat} Formula</div>
                <h3 className="text-sm font-bold uppercase tracking-widest mb-2">{p.name}</h3>
                <p className="text-xs text-zinc-400 mb-2 flex-1">{p.desc}</p>
                <p className="text-xl font-light mb-4">₹{p.price.toLocaleString('en-IN')}</p>
                <button onClick={() => addToCart(p)} className="w-full py-3 border border-black text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                  Add to Bag
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────────
  // SERVICES PAGE
  // ─────────────────────────────────────────────────────────────────────────────
  const ServicesPage = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4 block">Full Clinical Spectrum</span>
          <h2 className="text-5xl font-light mb-6 leading-tight">
            Comprehensive Dermatology<br/>
            <span className="italic font-serif">in Sangamner, Maharashtra</span>
          </h2>
          <p className="text-zinc-500 text-lg">
            All major skin, hair, and laser treatments available under one roof — every procedure personally overseen by Dr. Pravin Dayama.
          </p>
        </div>

        {/* Skin & Hair Side by Side */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="p-12 bg-zinc-50 border border-zinc-100 hover:border-black transition-all group">
            <div className="mb-8 text-zinc-400 group-hover:text-black transition-colors"><ShieldCheck size={48}/></div>
            <h3 className="text-3xl font-medium mb-3">Medical Dermatology</h3>
            <p className="text-zinc-500 text-sm mb-8">Evidence-based diagnosis and treatment of skin conditions, from common to complex.</p>
            <ul className="space-y-4 mb-10">
              {skinServices.map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-zinc-600 text-sm">
                  <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0"/>
                  {item}
                </li>
              ))}
            </ul>
            <button onClick={() => navigateTo('booking')} className="px-8 py-4 border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              Book Skin Consultation
            </button>
          </div>

          <div className="p-12 bg-black text-white hover:bg-zinc-900 transition-all group">
            <div className="mb-8 text-zinc-600 group-hover:text-zinc-400 transition-colors"><Zap size={48}/></div>
            <h3 className="text-3xl font-medium mb-3">Clinical Trichology</h3>
            <p className="text-zinc-400 text-sm mb-8">Advanced hair and scalp science — from thinning hair to regrowing hair on a bald scalp.</p>
            <ul className="space-y-4 mb-10">
              {hairServices.map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-zinc-300 text-sm">
                  <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0"/>
                  {item}
                </li>
              ))}
            </ul>
            <button onClick={() => navigateTo('booking')} className="px-8 py-4 border border-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              Book Hair Consultation
            </button>
          </div>
        </div>

        {/* Laser Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-4">Advanced Technology</span>
            <h3 className="text-4xl font-light">Laser Treatments<br/><span className="font-serif italic">All Major Technologies Available</span></h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {laserServices.map((ls, i) => (
              <div key={i} className="p-8 border border-zinc-100 hover:border-black hover:shadow-lg transition-all group">
                <ls.icon size={32} className="text-zinc-300 group-hover:text-black transition-colors mb-6"/>
                <h4 className="font-bold mb-3">{ls.name}</h4>
                <p className="text-xs text-zinc-500 leading-relaxed">{ls.desc}</p>
                <button onClick={() => navigateTo('booking')} className="mt-6 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
                  Enquire <ArrowRight size={12}/>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SEO Local Keywords Block */}
        <div className="bg-zinc-50 border border-zinc-100 p-10 text-center">
          <p className="text-xs text-zinc-400 leading-relaxed">
            <strong className="text-zinc-600">Serving patients from:</strong> Sangamner · Ahmednagar · Nashik · Pune · Aurangabad · Kopargaon · Shrirampur · Rahata · Sinnar · Igatpuri · Ghoti · Maharashtra
          </p>
        </div>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────────
  // PHARMACY PAGE
  // ─────────────────────────────────────────────────────────────────────────────
  const PharmacyPage = () => (
    <div className="animate-in fade-in duration-500 pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div>
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-400 mb-4 block">Doctor-Recommended</span>
            <h2 className="text-5xl font-light">Clinical Skincare<br/><span className="font-serif italic">The Prescription Shelf</span></h2>
            <p className="text-zinc-500 mt-4 max-w-md text-sm">Products recommended and stocked by Dr. Dayama's clinic for home-care protocols.</p>
          </div>
          <button onClick={() => setIsCartOpen(true)} className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest px-8 py-4 bg-black text-white hover:bg-zinc-800 transition-all">
            <ShoppingBag size={16}/> Bag ({cart.length})
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-x-6 gap-y-12">
          {products.map(p => (
            <div key={p.id} className="flex flex-col group">
              <div className="aspect-[3/4] bg-zinc-50 border border-zinc-100 mb-6 flex items-center justify-center text-zinc-100 group-hover:border-black transition-all relative overflow-hidden">
                <Package size={64} strokeWidth={0.5}/>
                <div className="absolute top-4 left-4 text-[8px] font-bold uppercase tracking-widest bg-black text-white px-2 py-1">
                  {p.cat}
                </div>
              </div>
              <div className="space-y-1 mb-4">
                <h3 className="text-sm font-bold uppercase tracking-widest">{p.name}</h3>
                <p className="text-xs text-zinc-400 italic">{p.desc}</p>
                <p className="text-xl font-light pt-1">₹{p.price.toLocaleString('en-IN')}</p>
              </div>
              <button onClick={() => addToCart(p)} className="w-full py-4 bg-white border border-zinc-200 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all mt-auto">
                Add To Bag
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────────
  // DOCTORS PAGE
  // ─────────────────────────────────────────────────────────────────────────────
  const DoctorsPage = () => (
    <div className="animate-in fade-in duration-500 pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Main Doctor Profile */}
        <div className="grid md:grid-cols-2 gap-20 items-start mb-24">
          <div className="aspect-[4/5] bg-zinc-50 border border-zinc-100 flex flex-col items-center justify-center text-zinc-300 relative overflow-hidden">
            <User size={80} strokeWidth={0.5}/>
            <span className="text-xs uppercase tracking-[0.3em] text-zinc-400 mt-4">Dr. Pravin Dayama</span>
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm border border-zinc-200 p-4">
              <div className="flex gap-1 mb-2"><Stars/></div>
              <p className="text-sm font-bold">4.7★ — {CLINIC.reviews} Verified Reviews</p>
              <p className="text-[10px] text-zinc-400 mt-1">Google Reviews · Sangamner, Maharashtra</p>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-400 block mb-6">Board Certified Dermatologist</span>
              <h2 className="text-5xl font-light mb-2">Dr. Pravin Dayama</h2>
              <p className="text-xl font-serif italic text-zinc-500">MD Dermatology · Venereology · Leprology</p>
            </div>

            <div className="space-y-5 text-zinc-600 leading-relaxed text-base">
              <p>
                Dr. Pravin Dayama is the founder and lead dermatologist at Skinnair — one of Maharashtra's most respected skin and hair clinics, located in Sangamner. With a comprehensive practice spanning medical dermatology, clinical trichology, and advanced laser treatments, Dr. Dayama brings expertise that was previously only accessible in major metros directly to patients across the Ahmednagar district.
              </p>
              <p>
                His unique approach combines rigorous evidence-based medicine with the full arsenal of modern laser and cosmetic technologies. Whether you are visiting for a stubborn acne scar, hair loss on a bald scalp, unwanted hair removal, or a complex chronic skin condition — Dr. Dayama personally conducts every consultation, diagnosis, and procedure.
              </p>
              <p className="text-sm italic text-zinc-400">
                "At Skinnair, there are no shortcuts. Each patient receives my complete attention from consultation to recovery."
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 py-10 border-y border-zinc-100">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Core Speciality</p>
                <p className="font-medium">Medical Dermatology, Venereology & Leprology</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Laser Expertise</p>
                <p className="font-medium">All Major Laser Platforms — Hair & Skin</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Hair Restoration</p>
                <p className="font-medium">PRP, Mesotherapy, LLLT, Topical Protocols</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Patient Promise</p>
                <p className="font-medium">Personal Consultation — Every Appointment</p>
              </div>
            </div>

            <div className="flex gap-4 flex-wrap">
              <button onClick={() => navigateTo('booking')} className="px-10 py-5 bg-black text-white text-xs font-bold uppercase tracking-widest shadow-xl hover:bg-zinc-800 transition-all">
                Book with Dr. Dayama
              </button>
              <a
                href={`https://wa.me/${CLINIC.whatsapp}?text=Hello%20Dr.%20Dayama%2C%20I%20want%20to%20book%20a%20consultation.`}
                target="_blank" rel="noopener noreferrer"
                className="px-8 py-5 bg-emerald-500 text-white text-xs font-bold uppercase tracking-widest hover:bg-emerald-600 transition-all flex items-center gap-2"
              >
                <MessageCircle size={16}/> WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Credentials / Achievements */}
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: Star, label: "Google Rating", value: "4.7★" },
            { icon: Award, label: "Patient Reviews", value: "3,629+" },
            { icon: Zap, label: "Laser Technologies", value: "All Major" },
            { icon: ShieldCheck, label: "Personal Care", value: "Every Patient" },
          ].map((item, i) => (
            <div key={i} className="p-8 bg-zinc-50 border border-zinc-100 text-center hover:border-black transition-all">
              <item.icon size={28} className="mx-auto mb-4 text-zinc-400"/>
              <p className="text-2xl font-bold mb-1">{item.value}</p>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────────
  // BOOKING PAGE
  // ─────────────────────────────────────────────────────────────────────────────
  const BookingPage = () => (
    <div className="animate-in fade-in duration-500 pt-32 pb-24 px-6 bg-zinc-50 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 block mb-4">Schedule Your Visit</span>
          <h2 className="text-5xl font-light">Book a Consultation<br/><span className="font-serif italic">with Dr. Pravin Dayama</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-10">

          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            <div className="p-6 bg-white border border-zinc-200 shadow-sm flex items-start gap-4">
              <Phone size={18} className="mt-0.5 text-emerald-500 flex-shrink-0"/>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Call / WhatsApp</p>
                <a href={`tel:${CLINIC.phone}`} className="text-base font-bold hover:underline block">{CLINIC.phone}</a>
                <a
                  href={`https://wa.me/${CLINIC.whatsapp}?text=Hello%2C%20I%20want%20to%20book%20a%20consultation.`}
                  target="_blank" rel="noopener noreferrer"
                  className="text-xs text-emerald-500 font-bold mt-1 flex items-center gap-1 hover:underline"
                >
                  <MessageCircle size={12}/> Open in WhatsApp
                </a>
              </div>
            </div>
            <div className="p-6 bg-white border border-zinc-200 shadow-sm flex items-start gap-4">
              <MapPin size={18} className="mt-0.5 flex-shrink-0"/>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Clinic Address</p>
                <p className="text-sm font-medium leading-relaxed">
                  Kaushalyam Building,<br/>Orange Corner, Suyog Colony,<br/>Sangamner, Maharashtra 422605
                </p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(CLINIC.addressOneLine)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="text-xs font-bold mt-2 flex items-center gap-1 hover:underline"
                >
                  Open in Maps <ArrowRight size={10}/>
                </a>
              </div>
            </div>
            <div className="p-6 bg-white border border-zinc-200 shadow-sm flex items-start gap-4">
              <Clock size={18} className="mt-0.5 flex-shrink-0"/>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Clinic Hours</p>
                <div className="space-y-1 text-sm">
                  <p><span className="font-medium">Mon–Sat:</span> 10:00 AM – 8:00 PM</p>
                  <p><span className="font-medium">Sunday:</span> By Appointment</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-black text-white flex items-start gap-4">
              <Stethoscope size={18} className="mt-0.5 flex-shrink-0 text-emerald-400"/>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Personal Care</p>
                <p className="text-sm">Dr. Dayama personally attends every patient — no handoffs.</p>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <form onSubmit={handleBookingSubmit} className="md:col-span-2 bg-white p-10 border border-zinc-200 shadow-2xl space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] pb-4 border-b border-zinc-100">Request a Consultation</h3>
              <p className="text-xs text-zinc-400 mt-3">We'll confirm your appointment via call or WhatsApp within 2 hours.</p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Full Name *</label>
                <input required value={bookingData.name} onChange={e => setBookingData({...bookingData, name: e.target.value})} type="text" placeholder="Your full name" className="w-full p-4 bg-zinc-50 border border-zinc-100 outline-none focus:border-black transition-all text-sm"/>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Phone / WhatsApp *</label>
                <input required value={bookingData.phone} onChange={e => setBookingData({...bookingData, phone: e.target.value})} type="tel" placeholder="+91 XXXXX XXXXX" className="w-full p-4 bg-zinc-50 border border-zinc-100 outline-none focus:border-black transition-all text-sm"/>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Email</label>
                <input value={bookingData.email} onChange={e => setBookingData({...bookingData, email: e.target.value})} type="email" placeholder="your@email.com" className="w-full p-4 bg-zinc-50 border border-zinc-100 outline-none focus:border-black transition-all text-sm"/>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Preferred Date</label>
                <input value={bookingData.date} onChange={e => setBookingData({...bookingData, date: e.target.value})} type="date" className="w-full p-4 bg-zinc-50 border border-zinc-100 outline-none focus:border-black transition-all text-sm"/>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Consultation Category *</label>
              <select value={bookingData.concern} onChange={e => setBookingData({...bookingData, concern: e.target.value})} className="w-full p-4 bg-zinc-50 border border-zinc-100 outline-none focus:border-black transition-all appearance-none text-sm">
                <option>General Dermatology (Skin)</option>
                <option>Acne & Acne Scar Treatment</option>
                <option>Laser Hair Removal</option>
                <option>Hair Loss & PRP Treatment</option>
                <option>Hair Restoration (Bald Scalp)</option>
                <option>Pigmentation & Melasma</option>
                <option>Anti-Ageing & Rejuvenation</option>
                <option>Eczema / Psoriasis / Chronic Skin</option>
                <option>Scalp Health & Dandruff</option>
                <option>Cosmetic Consultation</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Describe Your Concern</label>
              <textarea value={bookingData.message} onChange={e => setBookingData({...bookingData, message: e.target.value})} rows="4" placeholder="Brief description of your skin or hair concern, how long you've had it, and any treatments tried..." className="w-full p-4 bg-zinc-50 border border-zinc-100 outline-none focus:border-black transition-all resize-none text-sm"/>
            </div>
            <div className="flex gap-4">
              <button type="submit" className="flex-1 py-5 bg-black text-white font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-zinc-800 transition-all">
                Submit Consultation Request
              </button>
              <a
                href={`https://wa.me/${CLINIC.whatsapp}?text=Hello%20Dr.%20Dayama's%20Skinnair%2C%20I%20would%20like%20to%20book%20a%20consultation%20for%20${encodeURIComponent(bookingData.concern)}.`}
                target="_blank" rel="noopener noreferrer"
                className="px-6 py-5 bg-emerald-500 text-white font-bold uppercase tracking-[0.15em] text-[10px] hover:bg-emerald-600 transition-all flex items-center gap-2 flex-shrink-0"
              >
                <MessageCircle size={14}/> WhatsApp
              </a>
            </div>
            <p className="text-[10px] text-zinc-400 text-center">
              By submitting, you agree that our team may contact you at the number provided to confirm your appointment.
            </p>
          </form>
        </div>
      </div>
    </div>
  );

  // ─── ROUTER ─────────────────────────────────────────────────────────────────
  const renderPage = () => {
    switch (currentPage) {
      case 'services': return <ServicesPage/>;
      case 'pharmacy': return <PharmacyPage/>;
      case 'doctors': return <DoctorsPage/>;
      case 'booking': return <BookingPage/>;
      default: return <HomePage/>;
    }
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // ROOT RENDER
  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white flex flex-col">

      {/* SEO Meta — inject into document head in production */}
      {/* Title: Dr. Dayama's Skinnair | Best Dermatologist in Sangamner, Maharashtra */}
      {/* Description: Dr. Pravin Dayama — Sangamner's premier dermatologist. Advanced laser treatments, hair restoration, acne, eczema, psoriasis. 4.7★ Google Rating. */}

      {/* Status Notification */}
      {statusMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-black text-white px-8 py-4 text-[10px] font-bold uppercase tracking-widest shadow-2xl animate-in slide-in-from-top duration-300 whitespace-nowrap">
          {statusMessage}
        </div>
      )}

      {/* WhatsApp Float */}
      <WhatsAppFloat/>

      {/* Sticky Mobile Book Button */}
      <StickyMobileBook/>

      {/* ── CART SIDEBAR ── */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl p-10 flex flex-col animate-in slide-in-from-right duration-500">
            <div className="flex items-center justify-between mb-16">
              <div>
                <h2 className="text-3xl font-light tracking-tighter uppercase">Your Bag</h2>
                <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold mt-1">Clinical Skincare</p>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="hover:rotate-90 transition-transform"><X size={24}/></button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-8">
              {cart.length === 0 ? (
                <div className="text-zinc-400 text-center py-20 uppercase tracking-[0.2em] text-[10px] font-bold">Your bag is empty</div>
              ) : cart.map(item => (
                <div key={item.cartId} className="flex gap-6 pb-8 border-b border-zinc-100 items-start">
                  <div className="w-16 h-16 bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-300 flex-shrink-0">
                    <Package size={20}/>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[10px] uppercase tracking-widest mb-1">{item.name}</h4>
                    <p className="text-[10px] text-zinc-400 mb-2 uppercase tracking-tighter">{item.cat} Protocol</p>
                    <p className="text-sm font-medium">₹{item.price.toLocaleString('en-IN')}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.cartId)} className="text-zinc-300 hover:text-black transition-colors">
                    <Trash2 size={16}/>
                  </button>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="pt-10 border-t border-zinc-100">
                <div className="flex justify-between mb-8">
                  <span className="text-zinc-400 text-[10px] uppercase tracking-widest font-bold">Order Total</span>
                  <span className="font-bold text-xl">₹{cart.reduce((s, i) => s + i.price, 0).toLocaleString('en-IN')}</span>
                </div>
                <button onClick={handleCheckout} className="w-full py-5 bg-black text-white font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-zinc-800 transition-all">
                  Place Order
                </button>
                <p className="text-[9px] text-zinc-400 text-center mt-4">Delivery arrangements confirmed by clinic team</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── NAVIGATION ── */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => navigateTo('home')}>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tighter uppercase group-hover:tracking-[0.05em] transition-all duration-500">SKINNAIR</span>
              <span className="text-[8px] font-bold tracking-[0.25em] uppercase text-zinc-400">Dr. Dayama's</span>
            </div>
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1 ml-0.5"/>
          </div>
          <div className="hidden md:flex items-center gap-10">
            {[
              { key: 'services', label: 'Services' },
              { key: 'pharmacy', label: 'Skincare' },
              { key: 'doctors', label: 'Our Doctor' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => navigateTo(key)}
                className={`text-[10px] font-bold uppercase tracking-widest hover:opacity-50 transition-all ${currentPage === key ? 'border-b-2 border-black pb-1' : 'text-zinc-400'}`}
              >
                {label}
              </button>
            ))}
            <button onClick={() => setIsCartOpen(true)} className="relative text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-black transition-all">
              Bag {cart.length > 0 && <span className="absolute -top-3 -right-4 w-4 h-4 bg-black text-white text-[8px] flex items-center justify-center rounded-full animate-bounce">{cart.length}</span>}
            </button>
            <a href={`tel:${CLINIC.phone}`} className="px-5 py-2.5 border border-black text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-50 transition-colors flex items-center gap-2">
              <Phone size={12}/> Call
            </a>
            <button onClick={() => navigateTo('booking')} className="px-6 py-2.5 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors shadow-lg">
              Book Now
            </button>
          </div>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24}/> : <Menu size={24}/>}
          </button>
        </div>
        {isMenuOpen && (
          <div className="absolute top-20 left-0 w-full bg-white border-b border-zinc-100 p-8 flex flex-col gap-6 md:hidden animate-in slide-in-from-top duration-300">
            {[
              { key: 'services', label: 'Services' },
              { key: 'pharmacy', label: 'Skincare' },
              { key: 'doctors', label: 'Our Doctor' },
              { key: 'booking', label: 'Book Appointment' },
            ].map(({ key, label }) => (
              <button key={key} onClick={() => navigateTo(key)} className="text-3xl font-light uppercase tracking-tighter text-left">{label}</button>
            ))}
            <a href={`tel:${CLINIC.phone}`} className="text-3xl font-light uppercase tracking-tighter text-left text-emerald-600">{CLINIC.phone}</a>
          </div>
        )}
      </nav>

      <main className="flex-1">{renderPage()}</main>

      {/* ── FOOTER ── */}
      <footer className="bg-black text-white py-24 px-6 border-t border-zinc-900 mt-auto pb-32 md:pb-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="mb-2">
              <span className="text-2xl font-black tracking-tighter uppercase block">SKINNAIR</span>
              <span className="text-[10px] text-zinc-500 font-bold tracking-[0.3em] uppercase">Dr. Dayama's Clinic</span>
            </div>
            <p className="text-zinc-500 text-sm max-w-sm mb-4 leading-relaxed mt-6">
              Maharashtra's trusted dermatology and laser centre. Dr. Pravin Dayama personally attends every patient at our clinic in Sangamner — bringing metro-level expertise to Ahmednagar district.
            </p>
            <div className="flex items-center gap-2 mb-8">
              <Stars/>
              <span className="text-sm font-bold">4.7★</span>
              <span className="text-zinc-500 text-xs">· {CLINIC.reviews} Google Reviews</span>
            </div>
            <div className="flex gap-4">
              <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                <Instagram size={18}/>
              </a>
              <a
                href={`https://wa.me/${CLINIC.whatsapp}`}
                target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:bg-emerald-500 hover:border-emerald-500 transition-all cursor-pointer"
              >
                <MessageCircle size={18}/>
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-8">Contact</h5>
            <ul className="text-zinc-500 text-xs space-y-5">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="mt-0.5 flex-shrink-0"/>
                <span>Kaushalyam Building, Orange Corner, Suyog Colony, Sangamner, Maharashtra 422605</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14}/>
                <a href={`tel:${CLINIC.phone}`} className="hover:text-white transition-colors">{CLINIC.phone}</a>
              </li>
              <li className="flex items-center gap-3 text-emerald-400">
                <Stethoscope size={14}/>
                Dr. Dayama sees every patient personally
              </li>
              <li className="flex items-center gap-3 text-zinc-400">
                <Clock size={14}/>
                Mon–Sat: 10 AM – 8 PM
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-8">Treatments</h5>
            <ul className="text-zinc-500 text-xs space-y-4 font-medium">
              {["Medical Dermatology", "Laser Hair Removal", "Hair Restoration / PRP", "Acne & Scar Treatment", "Pigmentation Therapy", "Cosmetic Procedures", "Clinical Skincare"].map((item, i) => (
                <li key={i} onClick={() => navigateTo('services')} className="cursor-pointer hover:text-white transition-colors">{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6 text-[8px] text-zinc-700 uppercase tracking-[0.4em]">
          <span>© {new Date().getFullYear()} Dr. Dayama's Skinnair · Sangamner, Maharashtra</span>
          <span className="text-zinc-500 tracking-[0.3em] font-semibold">
            Best Dermatologist · Sangamner · Ahmednagar · Maharashtra
          </span>
          <span className="text-zinc-600 hover:text-zinc-400 transition-colors cursor-default">
            Created by Atharva Vanam
          </span>
        </div>

        {/* Schema Markup Comment for SEO */}
        {/* 
          RECOMMENDED: Add this JSON-LD in your <head> for local SEO:
          <script type="application/ld+json">{
            "@context": "https://schema.org",
            "@type": "MedicalClinic",
            "name": "Dr. Dayama's Skinnair",
            "description": "Premier dermatology and laser clinic in Sangamner, Maharashtra. Dr. Pravin Dayama personally attends every patient.",
            "url": "https://skinnair.in",
            "telephone": "+919049884354",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Kaushalyam Building, Orange Corner, Suyog Colony",
              "addressLocality": "Sangamner",
              "addressRegion": "Maharashtra",
              "postalCode": "422605",
              "addressCountry": "IN"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.7",
              "reviewCount": "3629",
              "bestRating": "5"
            },
            "medicalSpecialty": ["Dermatology", "Laser Treatment", "Trichology"],
            "physician": {
              "@type": "Physician",
              "name": "Dr. Pravin Dayama",
              "medicalSpecialty": "Dermatology"
            },
            "openingHoursSpecification": [{
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
              "opens": "10:00",
              "closes": "20:00"
            }]
          }</script>
        */}
      </footer>
    </div>
  );
};

export default App;
