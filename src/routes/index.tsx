import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu, X, Star, MapPin, Clock, Users, ArrowRight,
  ChevronDown, Instagram, Twitter, Facebook, Youtube,
  Mountain, Waves, Leaf, Camera, UtensilsCrossed, Binoculars,
  Check, Minus, Plus, ChevronRight, Lock, Tent, Compass,
  Route as RouteIcon, TrendingUp, Landmark,
} from "lucide-react";
import expKarakoram from "@/assets/exp-karakoram.jpg";
import expCulture from "@/assets/exp-culture.jpg";
import tourDeosai from "@/assets/tour-deosai.jpg";
import tourNagma from "@/assets/tour-nagma.jpg";
import blogFire from "@/assets/blog-fire.jpg";
import blogHockey from "@/assets/blog-hockey.jpg";

export const Route = createFileRoute("/")({
  component: App,
});

// ─── PALETTE ─────────────────────────────────────────────────────────────
const C = {
  bg: "#FFFFFF",
  bgAlt: "#F0F0F0",
  forest: "#2A4028",
  forestDeep: "#1A2418",
  blush: "#E5D8D8",
  blushDark: "#C8B8B8",
  ink: "#1A1A1A",
  muted: "#6B6B6B",
  border: "rgba(0,0,0,0.07)",
  serif: "'Crimson Text', Georgia, serif",
  sans: "'Inter', system-ui, sans-serif",
};

// ─── 3D PRESS BUTTON ─────────────────────────────────────────────────────
function Button3D({
  children, onClick, className = "", outline = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  outline?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-8 py-3.5 rounded-full text-[13px] font-semibold tracking-wider uppercase transition-all duration-200 ${className}`}
      style={{
        background: outline ? "transparent" : C.blushDark,
        border: outline ? `1.5px solid rgba(255,255,255,0.6)` : `1px solid ${C.blushDark}`,
        color: outline ? "white" : C.ink,
        boxShadow: "none",
        transition: "opacity 0.2s ease, background 0.2s ease",
        fontFamily: C.sans,
        letterSpacing: "0.07em",
      }}
      onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
      onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
    >
      {children}
    </button>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────
const NAV = [
  { label: "Home", href: "#home" },
  {
    label: "Expeditions", href: "#experiences",
    items: [
      { label: "K2 Base Camp Trek", desc: "World's second-highest summit" },
      { label: "Baltoro Glacier", desc: "Throne room of the mountain gods" },
      { label: "Spantik Peak Ascent", desc: "Golden Peak high-altitude climb" },
      { label: "Hispar Pass Crossing", desc: "The great ice highway" },
      { label: "Snow Lake Expedition", desc: "Remote glacier wilderness" },
    ],
  },
  {
    label: "Tours", href: "#destinations",
    items: [
      { label: "Hunza Valley Tour", desc: "Cherry blossoms & Rakaposhi views" },
      { label: "Skardu Discovery", desc: "Shangrila & Deosai Plains" },
      { label: "Fairy Meadows Escape", desc: "Below Nanga Parbat's north face" },
      { label: "Gilgit City Tour", desc: "Cultural heart of the north" },
      { label: "Attabad Lake Tour", desc: "Turquoise waters by boat" },
    ],
  },
  {
    label: "Trekking", href: "#trekking",
    items: [
      { label: "Day Hikes GB", desc: "Half & full-day mountain routes" },
      { label: "Multi-day Treks", desc: "3 to 21-day wilderness journeys" },
      { label: "High-Altitude Passes", desc: "Khunjerab, Babusar & beyond" },
      { label: "Technical Climbs", desc: "Guided 7000m & 8000m peaks" },
      { label: "Glacier Treks", desc: "Walk on living ice" },
    ],
  },
  {
    label: "Special Activities", href: "#special-activities",
    items: [
      { label: "Polo in Gilgit", desc: "Pakistan's ancient mountain sport" },
      { label: "Jeep Safari Karakoram", desc: "Off-road Highland exploration" },
      { label: "River Rafting Hunza", desc: "White-water thrills" },
      { label: "Winter Sports Naltar", desc: "Skiing & snowboarding" },
      { label: "Horseback Fairy Meadows", desc: "Ride beneath Nanga Parbat" },
    ],
  },
  { label: "Blogs", href: "#blogs" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact Us", href: "#contact" },
];

const HERO_CARDS = [
  { id: 1, name: "Hunza Valley", location: "Gilgit-Baltistan", img: "https://images.unsplash.com/photo-1592875146220-b769961ebe54?w=600&h=400&fit=crop&auto=format", nights: 5, rating: 4.9, type: "Group Tour", price: "PKR 45,000", tag: "Most Popular" },
  { id: 2, name: "Skardu", location: "Gilgit-Baltistan", img: "https://images.unsplash.com/photo-1597350340158-6b2c2ff93a3e?w=600&h=400&fit=crop&auto=format", nights: 4, rating: 4.9, type: "Private Expedition", price: "PKR 38,000", tag: "Top Rated" },
  { id: 3, name: "Fairy Meadows", location: "Diamer, GB", img: "https://images.unsplash.com/photo-1760366371766-1feff5bf14be?w=600&h=400&fit=crop&auto=format", nights: 3, rating: 4.9, type: "Guided Trek", price: "PKR 29,000", tag: "Highly Rated" },
];

const MORE_DESTINATIONS = [
  { id: 4, name: "Passu Cones", location: "Gojal, Hunza", img: "https://images.unsplash.com/photo-1753696252683-8e4d81bbc560?w=600&h=400&fit=crop&auto=format", nights: 6, rating: 4.8, type: "Expedition", price: "PKR 52,000", tag: "Editor's Choice" },
  { id: 5, name: "Naran Kaghan", location: "KPK, Pakistan", img: "https://images.unsplash.com/photo-1658817261180-2940a80fd019?w=600&h=400&fit=crop&auto=format", nights: 3, rating: 4.8, type: "Family Journey", price: "PKR 22,000", tag: "Staff Pick" },
  { id: 6, name: "Attabad Lake", location: "Hunza, GB", img: "https://images.unsplash.com/photo-1664872749442-01507d1f1c6e?w=600&h=400&fit=crop&auto=format", nights: 2, rating: 4.7, type: "Scenic Escape", price: "PKR 35,000", tag: "Featured Tour" },
];

const EXPEDITIONS = [
  { icon: Mountain, title: "K2 Base Camp Trek", desc: "World's second-highest summit", duration: "21 Days" },
  { icon: RouteIcon, title: "Baltoro Glacier", desc: "Throne room of the mountain gods", duration: "16 Days" },
  { icon: TrendingUp, title: "Spantik Peak Ascent", desc: "Golden Peak high-altitude climb", duration: "18 Days" },
  { icon: Compass, title: "Hispar Pass Crossing", desc: "The great ice highway", duration: "14 Days" },
  { icon: Landmark, title: "Snow Lake Expedition", desc: "Remote glacier wilderness", duration: "12 Days" },
];

const TREKKING_ROUTES = [
  { icon: Mountain, title: "Day Hikes GB", desc: "Half & full-day mountain routes", duration: "1 Day" },
  { icon: Tent, title: "Multi-day Treks", desc: "3 to 21-day wilderness journeys", duration: "3–21 Days" },
  { icon: TrendingUp, title: "High-Altitude Passes", desc: "Khunjerab, Babusar & beyond", duration: "5 Days" },
  { icon: Compass, title: "Technical Climbs", desc: "Guided 7000m & 8000m peaks", duration: "20+ Days" },
  { icon: RouteIcon, title: "Glacier Treks", desc: "Walk on living ice", duration: "7 Days" },
];

const SPECIAL_ACTIVITIES = [
  { icon: Users, label: "Polo in Gilgit", count: "Pakistan's ancient mountain sport" },
  { icon: Compass, label: "Jeep Safari Karakoram", count: "Off-road highland exploration" },
  { icon: Waves, label: "River Rafting Hunza", count: "White-water thrills" },
  { icon: Mountain, label: "Winter Sports Naltar", count: "Skiing & snowboarding" },
  { icon: Landmark, label: "Horseback Fairy Meadows", count: "Ride beneath Nanga Parbat" },
];

const ACTIVITIES = [
  { icon: Mountain, label: "Trekking", count: "120+ Routes" },
  { icon: Waves, label: "River Rafting", count: "30+ Runs" },
  { icon: Leaf, label: "Wellness", count: "20+ Retreats" },
  { icon: Camera, label: "Photography", count: "40+ Tours" },
  { icon: UtensilsCrossed, label: "Culinary", count: "50+ Experiences" },
  { icon: Binoculars, label: "Wildlife", count: "25+ Safaris" },
];

const BLOGS = [
  { title: "Ice Hockey Tournament in Skardu", excerpt: "Skardu hosts an exhilarating ice hockey tournament each winter, transforming frozen lakes into vibrant arenas. Local teams and visiting players compete amid breathtaking mountain scenery, showcasing skill, endurance, and community spirit. The event highlights Skardu's growing winter tourism appeal and celebrates sports culture in Pakistan's northern regions.", img: "https://images.unsplash.com/photo-1597350340158-6b2c2ff93a3e?w=700&h=500&fit=crop&auto=format", date: "Dec 15, 2024" },
  { title: "Mayfung Fire Festival Skardu (2025–26)", excerpt: "The Mayfung Fire Festival in Skardu is a lively celebration of the winter solstice that includes bonfires, traditional music, dancing, and local sports. This centuries-old Balti celebration, held on December 21st, welcomes winter with warmth, community, and prayers for success — providing guests with an immersive cultural experience set against Skardu's breathtaking mountain background.", img: "https://images.unsplash.com/photo-1760366371766-1feff5bf14be?w=700&h=500&fit=crop&auto=format", date: "Nov 28, 2024" },
];

const STATS = [
  { value: "8,000+", label: "Journeys Crafted" },
  { value: "60+", label: "GB Destinations" },
  { value: "12+", label: "Years in the Field" },
  { value: "4.9★", label: "Average Rating" },
];

const TESTIMONIALS = [
  { text: "Every detail was flawlessly arranged — from the vehicle to the mountain guide. The Hunza sunrise from Rakaposhi viewpoint is something I'll carry for life.", author: "Zara Hussain", role: "Architect, Lahore", rating: 5, destination: "Hunza Valley, GB" },
  { text: "I've done treks on four continents. Nothing compared to Fairy Meadows with Nanga Parbat at arm's reach. The team's knowledge of local culture was extraordinary.", author: "Tariq Malik", role: "Documentary Filmmaker, Karachi", rating: 5, destination: "Fairy Meadows, GB" },
  { text: "Our corporate retreat to Deosai Plains left the whole team transformed. The logistics were seamless, the venues stunning. Highly recommended for private groups.", author: "Ayesha & Bilal Chaudhry", role: "Founders, Islamabad", rating: 5, destination: "Skardu, Gilgit-Baltistan" },
];

const DESTINATIONS_LIST = ["Hunza Valley", "Skardu", "Fairy Meadows", "Passu Cones", "Naran Kaghan", "Attabad Lake", "Gilgit City", "Deosai Plains", "K2 Base Camp", "Naltar Valley"];
const ITINERARIES = [
  "Hunza Valley Explorer — 5 Days",
  "Skardu Discovery — 4 Days",
  "Fairy Meadows Escape — 3 Days",
  "Baltoro Glacier Trek — 16 Days",
  "K2 Base Camp Trek — 21 Days",
  "Deosai Plains Weekend — 3 Days",
];
const ACCOMMODATION_TYPES = ["Hotel", "Guest House", "Camp", "Mountain Lodge", "Boutique Inn"];
const TRANSPORT_TYPES = ["Premium SUV", "4x4 Jeep", "Private Car", "Minibus", "Horse"];

// ─── BOOKING FORM ────────────────────────────────────────────────────────
function JourneyForm({ onClose }: { onClose?: () => void }) {
  const [familySize, setFamilySize] = useState(2);
  const [bookingType, setBookingType] = useState<"group" | "private">("group");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([]);
  const [itinerary, setItinerary] = useState("");
  const [accommodation, setAccommodation] = useState("");
  const [transport, setTransport] = useState("");
  const [contact, setContact] = useState("");

  const toggleDestination = (d: string) => {
    setSelectedDestinations(prev =>
      prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]
    );
  };

  const inputBase: React.CSSProperties = {
    width: "100%", padding: "10px 14px", borderRadius: "10px",
    border: "1px solid rgba(0,0,0,0.11)", backgroundColor: "#FAFAFA",
    fontSize: "13px", color: C.ink, outline: "none", fontFamily: C.sans,
  };
  const label: React.CSSProperties = {
    display: "block", fontSize: "11px", fontWeight: 600,
    letterSpacing: "0.07em", textTransform: "uppercase",
    color: C.muted, marginBottom: "7px", fontFamily: C.sans,
  };

  return (
    <div className="rounded-2xl p-7 w-full" style={{ backgroundColor: "#FFFFFF", boxShadow: "0 8px 48px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.05)" }}>
      <div className="flex items-center justify-between mb-6">
        <p style={{ fontFamily: C.serif, fontSize: "22px", fontWeight: 400, color: C.ink }}>Design Your Journey</p>
        {onClose && (
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
            <X className="w-4 h-4" style={{ color: C.muted }} />
          </button>
        )}
      </div>

      <div className="mb-5">
        <label style={label}>Booking Type</label>
        <div className="grid grid-cols-2 gap-2">
          {([
            { type: "group" as const, Icon: Users, text: "Join Scheduled Group" },
            { type: "private" as const, Icon: Lock, text: "Private Trip" },
          ]).map(({ type, Icon, text }) => (
            <button key={type} onClick={() => setBookingType(type)}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-medium transition-all"
              style={{
                fontFamily: C.sans,
                backgroundColor: bookingType === type ? C.forest : "#F5F5F5",
                color: bookingType === type ? "#FFFFFF" : C.muted,
                border: `1px solid ${bookingType === type ? C.forest : "rgba(0,0,0,0.08)"}`,
              }}>
              <Icon className="w-4 h-4 flex-shrink-0" strokeWidth={2} />
              {text}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label style={label}>Select Dates</label>
        <div className="grid grid-cols-2 gap-2">
          <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} style={inputBase} />
          <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} style={inputBase} />
        </div>
      </div>

      {bookingType === "group" ? (
        <div className="mb-4">
          <label style={label}>Select Itinerary</label>
          <div className="relative">
            <select value={itinerary} onChange={e => setItinerary(e.target.value)} style={{ ...inputBase, appearance: "none", cursor: "pointer" }}>
              <option value="">Choose a scheduled itinerary</option>
              {ITINERARIES.map(it => <option key={it}>{it}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: C.muted }} />
          </div>
        </div>
      ) : (
        <div className="mb-4">
          <label style={label}>Destinations <span style={{ textTransform: "none", fontWeight: 400, letterSpacing: 0 }}>(select one or more)</span></label>
          <div className="flex flex-wrap gap-2">
            {DESTINATIONS_LIST.map(d => {
              const active = selectedDestinations.includes(d);
              return (
                <button key={d} type="button" onClick={() => toggleDestination(d)}
                  className="flex items-center gap-1.5 py-2 px-3 rounded-full text-xs font-medium transition-all"
                  style={{
                    fontFamily: C.sans,
                    backgroundColor: active ? C.forest : "#F5F5F5",
                    color: active ? "#FFFFFF" : C.muted,
                    border: `1px solid ${active ? C.forest : "rgba(0,0,0,0.08)"}`,
                  }}>
                  {active && <Check className="w-3 h-3" strokeWidth={3} />}
                  {d}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mb-4">
        <label style={label}>Contact No.</label>
        <input type="tel" value={contact} onChange={e => setContact(e.target.value)} placeholder="Contact number" style={inputBase} />
      </div>

      <div className="mb-4">
        <label style={label}>Family Size</label>
        <div className="flex items-center gap-3">
          <button onClick={() => setFamilySize(Math.max(1, familySize - 1))} className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-gray-100" style={{ border: "1px solid rgba(0,0,0,0.11)" }}>
            <Minus className="w-3.5 h-3.5" style={{ color: C.ink }} />
          </button>
          <span className="text-lg font-semibold w-8 text-center" style={{ color: C.ink, fontFamily: C.sans }}>{familySize}</span>
          <button onClick={() => setFamilySize(familySize + 1)} className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-gray-100" style={{ border: "1px solid rgba(0,0,0,0.11)" }}>
            <Plus className="w-3.5 h-3.5" style={{ color: C.ink }} />
          </button>
        </div>
      </div>

      <div className="mb-4">
        <label style={label}>Accommodation Type</label>
        <div className="relative">
          <select value={accommodation} onChange={e => setAccommodation(e.target.value)} style={{ ...inputBase, appearance: "none", cursor: "pointer" }}>
            <option value="">Accommodation Type</option>
            {ACCOMMODATION_TYPES.map(a => <option key={a}>{a}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: C.muted }} />
        </div>
      </div>

      <div className="mb-7">
        <label style={label}>Transport Type</label>
        <div className="relative">
          <select value={transport} onChange={e => setTransport(e.target.value)} style={{ ...inputBase, appearance: "none", cursor: "pointer" }}>
            <option value="">Transport type</option>
            {TRANSPORT_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: C.muted }} />
        </div>
      </div>

      <div className="flex gap-3">
        <button className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all hover:bg-gray-50" style={{ border: "1px solid rgba(0,0,0,0.10)", color: C.ink, fontFamily: C.sans }}>Request a change</button>
        <button className="flex-1 py-3 rounded-xl text-sm font-bold transition-all hover:opacity-90" style={{ backgroundColor: C.forest, color: "#FFFFFF", fontFamily: C.sans }}>Submit</button>
      </div>
    </div>
  );
}

type CardData = typeof HERO_CARDS[0];

function DestinationCard({ card, index }: { card: CardData; index: number }) {
  return (
    <motion.div
      initial={{ y: 56, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1"
      style={{ backgroundColor: "#FFFFFF", boxShadow: "0 2px 20px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)" }}
    >
      <div className="relative overflow-hidden" style={{ height: "220px" }}>
        <img src={card.img} alt={card.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
        <div className="absolute top-3 left-3">
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider uppercase" style={{ backgroundColor: "rgba(255,255,255,0.94)", color: C.ink, backdropFilter: "blur(6px)" }}>{card.tag}</span>
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full px-2 py-1" style={{ backgroundColor: "rgba(255,255,255,0.94)", backdropFilter: "blur(8px)" }}>
          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
          <span className="text-xs font-bold" style={{ color: C.ink }}>{card.rating}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-base leading-tight mb-1" style={{ fontFamily: C.serif, fontSize: "18px", color: C.ink }}>{card.name}</h3>
        <p className="text-xs flex items-center gap-1 mb-3" style={{ color: C.muted }}>
          <MapPin className="w-3 h-3 flex-shrink-0" /> {card.location}
        </p>
        <p className="text-xs font-medium mb-3" style={{ color: C.muted }}>
          Starting from <span className="font-bold" style={{ color: C.ink }}>{card.price} per person</span>
        </p>
        <div className="flex items-center gap-4 pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
          <span className="text-xs flex items-center gap-1" style={{ color: C.muted }}><Clock className="w-3 h-3" /> {card.nights} Nights</span>
          <span className="text-xs flex items-center gap-1" style={{ color: C.muted }}><Users className="w-3 h-3" /> {card.type}</span>
          <span className="ml-auto text-xs font-semibold flex items-center gap-0.5 transition-all group-hover:gap-1.5" style={{ color: C.forest }}>
            View <ChevronRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 70);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ fontFamily: C.sans, backgroundColor: C.bg, color: C.ink }}>

      <AnimatePresence>
        {bookingOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-6"
            style={{ backgroundColor: "rgba(10,16,10,0.6)", backdropFilter: "blur(6px)" }}
            onClick={() => setBookingOpen(false)}
          >
            <motion.div
              initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 220 }}
              className="w-full sm:max-w-xl overflow-auto"
              style={{ maxHeight: "92vh", borderRadius: "24px 24px 0 0" }}
              onClick={e => e.stopPropagation()}
            >
              <JourneyForm onClose={() => setBookingOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAV */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(200%)" : "none",
          borderBottom: scrolled ? `1px solid ${C.border}` : "none",
        }}
      >
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between" style={{ height: scrolled ? "56px" : "70px", transition: "height 0.4s ease" }}>
            <a href="#home" className="flex items-center gap-2.5 select-none flex-shrink-0">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-base transition-all duration-[400ms]" style={{ backgroundColor: scrolled ? C.forestDeep : "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.22)" }}>🏔</div>
              <div>
                <p style={{ fontFamily: C.serif, fontSize: "17px", fontWeight: 600, color: scrolled ? C.ink : "white", lineHeight: 1 }}>WanderSoul</p>
                <p style={{ fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase", color: scrolled ? C.muted : "rgba(255,255,255,0.5)", marginTop: "2px" }}>Northern Pakistan</p>
              </div>
            </a>

            <div className="hidden xl:flex items-center gap-5">
              {NAV.map(link => (
                <div key={link.label} className="relative"
                  onMouseEnter={() => link.items && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}>
                  <a href={link.href} className="flex items-center gap-0.5 whitespace-nowrap transition-colors duration-200"
                    style={{ color: scrolled ? C.ink : "rgba(255,255,255,0.88)", fontSize: "11px", letterSpacing: "0.05em", textTransform: "uppercase", fontWeight: 600, fontFamily: C.sans }}>
                    {link.label}
                    {link.items && (
                      <ChevronDown className="w-3 h-3 ml-0.5 transition-transform duration-200"
                        style={{ transform: activeDropdown === link.label ? "rotate(180deg)" : "rotate(0)", opacity: 0.45 }} />
                    )}
                  </a>
                  <AnimatePresence>
                    {link.items && activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-5 overflow-hidden rounded-2xl"
                        style={{ width: "260px", backgroundColor: "rgba(255,255,255,0.99)", backdropFilter: "blur(32px)", boxShadow: "0 20px 60px rgba(0,0,0,0.13), 0 0 0 1px rgba(0,0,0,0.06)" }}>
                        <div className="p-4">
                          <p style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: C.muted, marginBottom: "10px", paddingLeft: "4px" }}>{link.label}</p>
                          {link.items.map(item => (
                            <a key={item.label} href="#" className="flex flex-col py-2.5 px-3 rounded-xl transition-all group hover:bg-black/5">
                              <span className="text-[13px] font-semibold transition-colors group-hover:text-[#2A4028]" style={{ color: C.ink }}>{item.label}</span>
                              <span className="text-[11px] mt-0.5" style={{ color: C.muted }}>{item.desc}</span>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <button className="hidden lg:block rounded-full font-semibold transition-opacity duration-200 hover:opacity-85"
                style={{ padding: "9px 20px", fontSize: "12px", letterSpacing: "0.06em", fontFamily: C.sans, background: C.blushDark, color: C.ink, boxShadow: "none", border: "1px solid rgba(255,255,255,0.5)" }}>
                My Bucketlist
              </button>
              <button className="xl:hidden p-2 rounded-full transition-all" style={{ color: scrolled ? C.ink : "white" }} onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="xl:hidden overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.99)", backdropFilter: "blur(24px)" }}>
              <div className="px-6 pb-8 pt-3">
                {NAV.map(link => (
                  <a key={link.label} href={link.href} className="flex items-center justify-between py-3.5"
                    style={{ color: C.ink, borderBottom: `1px solid ${C.border}`, fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}
                    onClick={() => setMobileOpen(false)}>
                    {link.label}
                    <ChevronRight className="w-4 h-4 opacity-20" />
                  </a>
                ))}
                <div className="mt-5 flex gap-3">
                  <button className="flex-1 py-3.5 rounded-full text-sm font-bold" style={{ background: C.blushDark, color: C.ink, boxShadow: "none" }} onClick={() => { setBookingOpen(true); setMobileOpen(false); }}>Book Now</button>
                  <button className="flex-1 py-3.5 rounded-full text-sm font-semibold" style={{ background: C.blushDark, color: C.ink, boxShadow: "none" }}>My Bucketlist</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden" style={{ height: "100vh" }}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1502252430442-aac78f397426?w=1920&h=1080&fit=crop&auto=format)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(18,26,18,0.5) 0%, rgba(18,26,18,0.1) 40%, rgba(18,26,18,0.06) 58%, rgba(255,255,255,0.5) 88%, #ffffff 100%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 42%, rgba(8,14,8,0.3) 100%)" }} />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6" style={{ paddingBottom: "150px" }}>
          <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: C.serif, fontSize: "60px", fontWeight: 400, lineHeight: 1.12, color: "white", textShadow: "0 2px 48px rgba(0,0,0,0.22)", marginBottom: "20px" }}>
            Let your<br />
            <em style={{ fontStyle: "italic" }}>mind drift.</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.9 }}
            style={{ fontFamily: C.sans, fontSize: "20px", fontWeight: 400, color: "rgba(255,255,255,0.80)", lineHeight: 1.6, marginBottom: "38px", maxWidth: "480px" }}>
            We craft journeys that linger in memory<br />long after the footsteps fade.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, duration: 0.8 }} className="flex items-center gap-4" style={{ marginTop: "28px" }}>
            <Button3D onClick={() => setBookingOpen(true)}>Book Now</Button3D>
            <Button3D outline>Explore</Button3D>
          </motion.div>
        </div>
      </section>

      {/* EXPEDITIONS */}
      <section id="experiences" className="relative z-10" style={{ marginTop: "-90px", backgroundColor: C.bg, borderRadius: "28px 28px 0 0" }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 pt-14 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: C.muted, marginBottom: "12px" }}>High-Altitude Journeys</p>
              <h2 style={{ fontFamily: C.serif, fontSize: "clamp(2.2rem, 5vw, 3.2rem)", fontWeight: 400, color: C.ink, marginBottom: "18px" }}>Expeditions</h2>
              <p className="mb-8 text-sm" style={{ color: C.muted, lineHeight: 1.85, maxWidth: "440px" }}>Traverse the earth's greatest mountain concentration — K2, Broad Peak, Gasherbrum. Expert-led expeditions through glaciers, ancient passes, and forgotten valleys.</p>
              <div className="space-y-3">
                {EXPEDITIONS.map((exp) => {
                  const Icon = exp.icon;
                  return (
                    <div key={exp.title} className="flex items-center gap-4 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(42,64,40,0.08)" }}>
                        <Icon className="w-4 h-4" style={{ color: C.forest }} strokeWidth={1.75} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold" style={{ color: C.ink }}>{exp.title}</p>
                        <p className="text-xs" style={{ color: C.muted }}>{exp.desc}</p>
                      </div>
                      <span className="text-[11px] font-semibold flex-shrink-0" style={{ color: C.forest }}>{exp.duration}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-8">
                <Button3D onClick={() => setBookingOpen(true)}>
                  <span className="flex items-center gap-2">Plan an Expedition <ArrowRight className="w-4 h-4" /></span>
                </Button3D>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: "4/3", boxShadow: "0 28px 80px rgba(0,0,0,0.12)" }}>
                <img src={expKarakoram} alt="Karakoram expedition" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-5 left-8 px-4 py-3 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.97)", backdropFilter: "blur(16px)", boxShadow: "0 8px 32px rgba(0,0,0,0.10), 0 0 0 1px rgba(0,0,0,0.04)" }}>
                <div className="flex items-center gap-2">
                  <div className="flex">{[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-amber-500 text-amber-500" />)}</div>
                  <span className="text-xs font-semibold" style={{ color: C.ink }}>4.9 · 500+ Reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOURS */}
      <section id="destinations" style={{ backgroundColor: C.bgAlt }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-24">
          <div className="text-center mb-12">
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: C.muted, marginBottom: "12px" }}>Private Expeditions & Group Tours</p>
            <h2 style={{ fontFamily: C.serif, fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 400, color: C.ink }}>Our Signature Tours</h2>
            <p className="mt-3 max-w-lg mx-auto text-sm" style={{ color: C.muted, lineHeight: 1.75 }}>Handcrafted experiences through Pakistan's most extraordinary northern landscapes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {HERO_CARDS.map((card, i) => <DestinationCard key={card.id} card={card} index={i} />)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MORE_DESTINATIONS.map((card, i) => <DestinationCard key={card.id} card={card} index={i + 3} />)}
          </div>
          <div className="mt-10 text-center">
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3" style={{ color: C.forest }}>
              View All Tours <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* TREKKING */}
      <section id="trekking" style={{ backgroundColor: C.bg }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative lg:order-1">
              <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: "4/3", boxShadow: "0 28px 80px rgba(0,0,0,0.12)" }}>
                <img src={tourDeosai} alt="Trekking in Deosai" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-6 rounded-2xl overflow-hidden hidden sm:block" style={{ width: "150px", height: "115px", boxShadow: "0 12px 40px rgba(0,0,0,0.18)", border: "4px solid #FFFFFF" }}>
                <img src={tourNagma} alt="Nagma Valley trek" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="lg:order-2">
              <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: C.muted, marginBottom: "12px" }}>On Foot, At Altitude</p>
              <h2 style={{ fontFamily: C.serif, fontSize: "clamp(2.2rem, 5vw, 3.2rem)", fontWeight: 400, color: C.ink, marginBottom: "18px" }}>Trekking</h2>
              <p className="mb-8 text-sm" style={{ color: C.muted, lineHeight: 1.85, maxWidth: "440px" }}>From half-day valley walks to three-week wilderness crossings — guided routes across Gilgit-Baltistan's passes, glaciers and ridgelines.</p>
              <div className="space-y-3">
                {TREKKING_ROUTES.map((t) => {
                  const Icon = t.icon;
                  return (
                    <div key={t.title} className="flex items-center gap-4 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(42,64,40,0.08)" }}>
                        <Icon className="w-4 h-4" style={{ color: C.forest }} strokeWidth={1.75} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold" style={{ color: C.ink }}>{t.title}</p>
                        <p className="text-xs" style={{ color: C.muted }}>{t.desc}</p>
                      </div>
                      <span className="text-[11px] font-semibold flex-shrink-0" style={{ color: C.forest }}>{t.duration}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-8">
                <Button3D onClick={() => setBookingOpen(true)}>
                  <span className="flex items-center gap-2">Find Your Trek <ArrowRight className="w-4 h-4" /></span>
                </Button3D>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIAL ACTIVITIES */}
      <section id="special-activities" className="relative overflow-hidden" style={{ backgroundColor: C.bgAlt }}>
        <div className="absolute inset-0 bg-cover bg-center opacity-[0.07]" style={{ backgroundImage: `url(${expCulture})` }} />
        <div className="relative max-w-screen-xl mx-auto px-6 lg:px-10 py-24">
          <div className="text-center mb-16">
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: C.muted, marginBottom: "12px" }}>Beyond The Trail</p>
            <h2 style={{ fontFamily: C.serif, fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 400, color: C.ink }}>Special Activities</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {SPECIAL_ACTIVITIES.map((act, i) => {
              const Icon = act.icon;
              return (
                <motion.div key={act.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.5 }}
                  className="flex flex-col items-center gap-4 p-6 rounded-2xl cursor-pointer group transition-all duration-300 hover:-translate-y-1"
                  style={{ border: `1px solid ${C.border}`, backgroundColor: C.bg }}>
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: C.bgAlt, border: `1px solid ${C.border}`, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                    <Icon className="w-7 h-7" style={{ color: C.forest }} strokeWidth={1.5} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold" style={{ fontFamily: C.serif, fontSize: "15px", color: C.ink }}>{act.label}</p>
                    <p className="text-[11px] mt-1" style={{ color: C.muted }}>{act.count}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-5">
            <p style={{ color: C.muted, fontStyle: "italic", fontFamily: C.serif, fontSize: "17px" }}>Not sure where to start?</p>
            <Button3D onClick={() => setBookingOpen(true)}>
              <span className="flex items-center gap-2">Talk to a Specialist <ArrowRight className="w-4 h-4" /></span>
            </Button3D>
          </div>
        </div>
      </section>

      {/* GENERAL ACTIVITIES */}
      <section style={{ backgroundColor: C.bg }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-24">
          <div className="text-center mb-16">
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: C.muted, marginBottom: "12px" }}>For Every Soul</p>
            <h2 style={{ fontFamily: C.serif, fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 400, color: C.ink }}>Choose Your Adventure</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {ACTIVITIES.map((act, i) => {
              const Icon = act.icon;
              return (
                <motion.div key={act.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.5 }}
                  className="flex flex-col items-center gap-4 p-6 rounded-2xl cursor-pointer group transition-all duration-300 hover:-translate-y-1"
                  style={{ border: `1px solid ${C.border}`, backgroundColor: C.bgAlt }}>
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: "#FFFFFF", border: `1px solid ${C.border}`, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                    <Icon className="w-7 h-7" style={{ color: C.forest }} strokeWidth={1.5} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold" style={{ fontFamily: C.serif, fontSize: "15px", color: C.ink }}>{act.label}</p>
                    <p className="text-[11px] mt-1" style={{ color: C.muted }}>{act.count}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BLOGS */}
      <section id="blogs" style={{ backgroundColor: C.bgAlt }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-28">
          <h2 style={{ fontFamily: C.serif, fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 400, color: C.ink, marginBottom: "56px" }}>Blogs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOGS.map((post, i) => (
              <motion.div key={post.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.75 }}
                className="flex flex-col rounded-2xl overflow-hidden" style={{ backgroundColor: C.bg, boxShadow: "0 2px 20px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)" }}>
                <div className="overflow-hidden" style={{ height: "220px" }}>
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col flex-1 p-7">
                  <span className="text-[11px]" style={{ color: C.muted }}>{post.date}</span>
                  <h3 style={{ fontFamily: C.serif, fontSize: "clamp(1.3rem, 2.5vw, 1.7rem)", fontWeight: 400, color: C.ink, lineHeight: 1.3, margin: "10px 0 14px" }}>{post.title}</h3>
                  <p className="flex-1" style={{ color: C.muted, lineHeight: 1.8, fontSize: "14px" }}>{post.excerpt}</p>
                  <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold mt-6 transition-all hover:gap-3" style={{ color: C.forest }}>
                    Take a tour now <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all" style={{ color: C.forest }}>View all articles <ArrowRight className="w-4 h-4" /></a>
          </div>
        </div>
      </section>

      {/* JOURNEY / BOOKING */}
      <section id="features" style={{ backgroundColor: C.bg }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}>
              <h2 style={{ fontFamily: C.serif, fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 400, color: C.ink, lineHeight: 1.2, marginBottom: "36px" }}>
                Your Journey,<br /><em>Defined By You</em>
              </h2>
              <ul className="space-y-4 mb-12">
                {["Premium SUVs and private transport available", "Expert-led cultural expeditions", "Private horseback mountain trails", "Hotels, guest houses and restaurants available", "Discreet, high-profile protection", "Secluded venues for corporate retreats"].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: C.forest }} strokeWidth={2.5} />
                    <span style={{ color: C.muted, lineHeight: 1.6, fontSize: "15px" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-4">
                {STATS.map((stat, i) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="p-5 rounded-2xl" style={{ backgroundColor: i % 2 === 0 ? "#FFFFFF" : C.bgAlt, border: `1px solid ${C.border}` }}>
                    <p style={{ fontFamily: C.serif, fontSize: "1.75rem", fontWeight: 400, color: C.ink }}>{stat.value}</p>
                    <p style={{ fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase", color: C.muted, marginTop: "4px" }}>{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}>
              <JourneyForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="reviews" style={{ backgroundColor: C.bg }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 py-28">
          <div className="text-center mb-16">
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: C.muted, marginBottom: "12px" }}>Traveler Stories</p>
            <h2 style={{ fontFamily: C.serif, fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 400, color: C.ink }}>Words that warm us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.author} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.14, duration: 0.75 }}
                className="p-8 rounded-3xl flex flex-col" style={{ backgroundColor: C.bgAlt, border: `1px solid ${C.border}` }}>
                <div className="flex mb-5">{[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-amber-500 text-amber-500" />)}</div>
                <p className="text-base flex-1 mb-6" style={{ color: C.muted, lineHeight: 1.85, fontStyle: "italic" }}>"{t.text}"</p>
                <div className="flex items-center justify-between pt-5" style={{ borderTop: `1px solid ${C.border}` }}>
                  <div>
                    <p style={{ fontFamily: C.serif, fontSize: "15px", fontWeight: 600, color: C.ink }}>{t.author}</p>
                    <p style={{ fontSize: "11px", color: C.muted, marginTop: "2px" }}>{t.role}</p>
                  </div>
                  <span className="text-[10px] font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: "rgba(42,64,40,0.08)", color: C.forest }}>{t.destination}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative overflow-hidden" style={{ backgroundColor: C.forestDeep }}>
        <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=1920&h=600&fit=crop&auto=format)" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-10 py-24 text-center">
          <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.32em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "18px" }}>Your Journey Awaits</p>
          <h2 style={{ fontFamily: C.serif, color: "#FFFFFF", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 400, lineHeight: 1.25, marginBottom: "20px" }}>
            Ready to let your<br /><em>mind drift?</em>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.85, marginBottom: "40px", maxWidth: "400px", margin: "0 auto 40px" }}>
            Join 8,000+ travelers who receive our handpicked destination guides and exclusive early-access offers from Pakistan's North.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
            <input type="email" placeholder="Your email address" className="flex-1 px-5 py-3.5 rounded-full text-sm outline-none"
              style={{ backgroundColor: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)", color: "#FFFFFF", fontFamily: C.sans }} />
            <Button3D>Subscribe</Button3D>
          </div>
          <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", marginTop: "16px" }}>No spam, ever. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" style={{ backgroundColor: "#0F1510", color: "#FFFFFF" }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 pt-20 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5 mb-5">
                <span className="text-2xl">🏔</span>
                <span style={{ fontFamily: C.serif, fontSize: "20px", fontWeight: 600 }}>WanderSoul</span>
              </div>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.42)", lineHeight: 1.85, maxWidth: "280px", marginBottom: "24px" }}>
                Curating extraordinary journeys through Pakistan's northern highlands — for souls who seek transformation, not just travel.
              </p>
              <div className="flex gap-3">
                {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ backgroundColor: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.45)" }}>
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            {[
              { title: "Explore", links: ["Hunza Valley", "Skardu", "Fairy Meadows", "K2 Base Camp", "Naran Kaghan"] },
              { title: "Company", links: ["About Us", "Our Story", "Careers", "Press", "Partners"] },
              { title: "Support", links: ["Contact Us", "FAQs", "Booking Guide", "Cancellation Policy", "Travel Insurance"] },
            ].map(col => (
              <div key={col.title}>
                <p style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "18px" }}>{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.45)" }}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.24)" }}>© 2024 WanderSoul. All rights reserved.</p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(item => (
                <a key={item} href="#" className="text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.24)" }}>{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
