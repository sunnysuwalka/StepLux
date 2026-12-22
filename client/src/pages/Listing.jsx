import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  LuArrowRight,
  LuCheck,
  LuChevronDown,
  LuHeart,
  LuSlidersHorizontal,
  LuStar,
  LuX,
} from "react-icons/lu";

/* ----------------------------- helpers / ui ----------------------------- */

const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;
const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const ImgSlot = ({ desc, className = "" }) => (
  <div
    className={`flex items-center justify-center text-center p-3 bg-[#d6d6d6] border border-dashed border-black/30 font-inter text-xs italic text-black/60 ${className}`}
  >
    {desc}
  </div>
);

/* ------------------------------ filter config ------------------------------ */

const TYPES = ["Sneakers", "Formal Shoes", "Loafers", "Sandals", "Slippers", "Boots", "Flats", "Heels", "Ethnic"];
const OCCASIONS = ["Casual Wear", "Office Wear", "Party Wear", "Wedding Wear", "Sports & Fitness", "Travel & Outdoor", "Everyday Wear"];
const COLORS = [
  { name: "Black", hex: "#111111" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Brown", hex: "#6B4226" },
  { name: "Tan", hex: "#C69C6D" },
  { name: "Maroon", hex: "#7A1F2B" },
  { name: "Grey", hex: "#9A9A9A" },
  { name: "Green", hex: "#0B7A55" },
  { name: "Pink", hex: "#E8A0B4" },
];
const SIZES = ["UK 1", "UK 2", "UK 3", "UK 4", "UK 5", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];
const PRICES = [
  { key: "p1", label: "Under ₹1,000", min: 0, max: 999 },
  { key: "p2", label: "₹1,000 – ₹2,000", min: 1000, max: 2000 },
  { key: "p3", label: "₹2,000 – ₹3,500", min: 2001, max: 3500 },
  { key: "p4", label: "Above ₹3,500", min: 3501, max: Infinity },
];
const OFFERS = ["On sale", "New arrivals"];

// order here = order in the sidebar
const GROUPS = [
  { key: "gender", title: "Gender", options: ["Men", "Women", "Kids"] },
  { key: "type", title: "Type", options: TYPES },
  { key: "occasion", title: "Occasion", options: OCCASIONS },
  { key: "price", title: "Price", options: PRICES.map((p) => p.key) },
  { key: "size", title: "Size", options: SIZES },
  { key: "color", title: "Colour", options: COLORS.map((c) => c.name) },
  { key: "offer", title: "Offers", options: OFFERS },
];

const emptyFilters = () => Object.fromEntries(GROUPS.map((g) => [g.key, []]));

const priceLabel = (key) => PRICES.find((p) => p.key === key)?.label ?? key;
const pillLabel = (group, val) => {
  if (group === "price") return priceLabel(val);
  if (group === "size") return `Size ${val.replace("UK ", "")}`;
  return val;
};

/* ------------------------- route -> starting filters ------------------------- */

const PRESETS = {
  man: { title: "men's footwear.", eyebrow: "for him", filters: { gender: ["Men"] } },
  women: { title: "women's footwear.", eyebrow: "for her", filters: { gender: ["Women"] } },
  kids: { title: "kids' footwear.", eyebrow: "for little steps", filters: { gender: ["Kids"] } },
  sale: { title: "the sale.", eyebrow: "limited time", filters: { offer: ["On sale"] } },
  newandfeatured: { title: "new & featured.", eyebrow: "just landed", filters: { offer: ["New arrivals"] } },
};

const getPreset = (category) => {
  if (!category) return { title: "all footwear.", eyebrow: "the full collection", filters: {} };
  if (PRESETS[category]) return PRESETS[category];
  const type = TYPES.find((t) => slugify(t) === category);
  if (type) return { title: `${type.toLowerCase()}.`, eyebrow: "shop by type", filters: { type: [type] } };
  return { title: "all footwear.", eyebrow: "the full collection", filters: {} };
};

/* ------------------------------ hardcoded data ------------------------------ */
// TODO: replace with API data. Shape: { id, name, type, genders[], occasions[], color, sizes[], price, mrp, isNew, rating, reviews, addedOn, desc }

const S_ADULT = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];
const S_WOMEN = ["UK 3", "UK 4", "UK 5", "UK 6", "UK 7"];
const S_KIDS = ["UK 1", "UK 2", "UK 3", "UK 4"];

const PRODUCTS = [
  { id: 1, name: "Court Classic Sneaker", type: "Sneakers", genders: ["Men", "Women"], occasions: ["Casual Wear", "Everyday Wear"], color: "White", sizes: ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9"], price: 3499, mrp: 4299, isNew: false, rating: 4.6, reviews: 312, addedOn: 20, desc: "Product image: transparent-background PNG of a clean white leather low-top sneaker with a green heel tab, 3/4 side angle, soft grounded shadow." },
  { id: 2, name: "Street Runner Sneaker", type: "Sneakers", genders: ["Men"], occasions: ["Sports & Fitness", "Casual Wear"], color: "Black", sizes: S_ADULT, price: 2799, mrp: 3499, isNew: true, rating: 4.4, reviews: 188, addedOn: 3, desc: "Product image: transparent PNG of a black mesh running sneaker with a white midsole and neon green accent, side profile, soft shadow." },
  { id: 3, name: "Derby Formal Shoe", type: "Formal Shoes", genders: ["Men"], occasions: ["Office Wear", "Wedding Wear"], color: "Black", sizes: S_ADULT, price: 3999, mrp: 4999, isNew: false, rating: 4.7, reviews: 421, addedOn: 30, desc: "Product image: transparent PNG of a black leather derby shoe, 3/4 front angle with a subtle toe-cap shine, soft shadow." },
  { id: 4, name: "Brogue Oxford", type: "Formal Shoes", genders: ["Men"], occasions: ["Office Wear"], color: "Brown", sizes: ["UK 7", "UK 8", "UK 9", "UK 10"], price: 4499, mrp: 4499, isNew: true, rating: 4.5, reviews: 96, addedOn: 2, desc: "Product image: transparent PNG of a brown leather brogue oxford with perforated wingtip detail, 3/4 angle, soft shadow." },
  { id: 5, name: "Suede Penny Loafer", type: "Loafers", genders: ["Men"], occasions: ["Office Wear", "Casual Wear"], color: "Tan", sizes: ["UK 6", "UK 7", "UK 8", "UK 9"], price: 2999, mrp: 3599, isNew: false, rating: 4.3, reviews: 140, addedOn: 18, desc: "Product image: transparent PNG of a tan suede penny loafer, side profile with a slight tilt, stitching visible, soft shadow." },
  { id: 6, name: "Tassel Loafer", type: "Loafers", genders: ["Women"], occasions: ["Office Wear", "Everyday Wear"], color: "Maroon", sizes: S_WOMEN, price: 2699, mrp: 2699, isNew: true, rating: 4.2, reviews: 64, addedOn: 4, desc: "Product image: transparent PNG of a maroon leather tassel loafer, 3/4 angle showing the tassel detail, soft shadow." },
  { id: 7, name: "Block Heel Sandal", type: "Heels", genders: ["Women"], occasions: ["Party Wear", "Wedding Wear"], color: "Tan", sizes: S_WOMEN, price: 2499, mrp: 3199, isNew: false, rating: 4.5, reviews: 230, addedOn: 12, desc: "Product image: transparent PNG of a nude block-heel sandal with an ankle strap, side profile showing heel height, soft shadow." },
  { id: 8, name: "Stiletto Ankle Strap", type: "Heels", genders: ["Women"], occasions: ["Party Wear"], color: "Black", sizes: ["UK 3", "UK 4", "UK 5", "UK 6"], price: 3299, mrp: 3999, isNew: true, rating: 4.4, reviews: 77, addedOn: 1, desc: "Product image: transparent PNG of black patent stiletto heels with an ankle strap, side profile, soft shadow." },
  { id: 9, name: "Ballet Flat with Bow", type: "Flats", genders: ["Women"], occasions: ["Everyday Wear", "Office Wear"], color: "Pink", sizes: S_WOMEN, price: 1499, mrp: 1999, isNew: false, rating: 4.1, reviews: 158, addedOn: 25, desc: "Product image: transparent PNG of a blush-pink leather ballet flat with a small bow, 3/4 angle, soft shadow." },
  { id: 10, name: "Strappy Leather Sandal", type: "Sandals", genders: ["Men", "Women"], occasions: ["Casual Wear", "Travel & Outdoor"], color: "Brown", sizes: ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9"], price: 1899, mrp: 2399, isNew: false, rating: 4.3, reviews: 205, addedOn: 15, desc: "Product image: transparent PNG of brown leather strappy sandals with a cushioned footbed, high 3/4 angle showing the buckle, soft shadow." },
  { id: 11, name: "Everyday Comfort Slipper", type: "Slippers", genders: ["Men", "Women", "Kids"], occasions: ["Everyday Wear"], color: "Grey", sizes: ["UK 3", "UK 4", "UK 5", "UK 6", "UK 7", "UK 8", "UK 9"], price: 899, mrp: 1199, isNew: false, rating: 4.0, reviews: 540, addedOn: 40, desc: "Product image: transparent PNG of a grey cushioned slip-on slipper, 3/4 angle showing the thick footbed, soft shadow." },
  { id: 12, name: "Chelsea Ankle Boot", type: "Boots", genders: ["Men"], occasions: ["Casual Wear", "Travel & Outdoor"], color: "Brown", sizes: ["UK 7", "UK 8", "UK 9", "UK 10"], price: 4299, mrp: 5299, isNew: true, rating: 4.8, reviews: 112, addedOn: 5, desc: "Product image: transparent PNG of a dark brown leather Chelsea boot with an elastic side panel, side profile, soft shadow." },
  { id: 13, name: "Trail Hiker Boot", type: "Boots", genders: ["Men", "Women"], occasions: ["Travel & Outdoor"], color: "Green", sizes: ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10"], price: 4999, mrp: 5999, isNew: false, rating: 4.6, reviews: 89, addedOn: 22, desc: "Product image: transparent PNG of an olive-green rugged hiking boot with a lug sole and contrast laces, side profile, soft shadow." },
  { id: 14, name: "Embroidered Mojari", type: "Ethnic", genders: ["Men", "Women"], occasions: ["Wedding Wear", "Party Wear"], color: "Maroon", sizes: ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9"], price: 1999, mrp: 2499, isNew: false, rating: 4.7, reviews: 267, addedOn: 10, desc: "Product image: transparent PNG of a pair of maroon mojaris with gold thread embroidery, one shoe angled front-left, the other side-on, soft shadow." },
  { id: 15, name: "Handcrafted Kolhapuri", type: "Ethnic", genders: ["Men", "Women"], occasions: ["Casual Wear", "Everyday Wear"], color: "Tan", sizes: ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9"], price: 1799, mrp: 1999, isNew: true, rating: 4.5, reviews: 134, addedOn: 6, desc: "Product image: transparent PNG of a tan hand-stitched Kolhapuri chappal, 3/4 top angle showing braided straps, soft shadow." },
  { id: 16, name: "Mini Court Sneaker", type: "Sneakers", genders: ["Kids"], occasions: ["Everyday Wear", "Sports & Fitness"], color: "White", sizes: S_KIDS, price: 1599, mrp: 1999, isNew: true, rating: 4.6, reviews: 98, addedOn: 7, desc: "Product image: transparent PNG of a small white kids' sneaker with a green velcro strap, 3/4 side angle, soft shadow." },
  { id: 17, name: "School Shoe Lace-up", type: "Formal Shoes", genders: ["Kids"], occasions: ["Everyday Wear"], color: "Black", sizes: S_KIDS, price: 1299, mrp: 1599, isNew: false, rating: 4.2, reviews: 321, addedOn: 35, desc: "Product image: transparent PNG of a black leather kids' school shoe with a rounded toe, 3/4 front angle, soft shadow." },
  { id: 18, name: "Splash Kids Sandal", type: "Sandals", genders: ["Kids"], occasions: ["Casual Wear", "Travel & Outdoor"], color: "Green", sizes: S_KIDS, price: 799, mrp: 999, isNew: false, rating: 4.0, reviews: 74, addedOn: 28, desc: "Product image: transparent PNG of a green and white kids' sports sandal with double velcro straps, top 3/4 angle, soft shadow." },
];

/* --------------------------- filtering / sorting --------------------------- */

const SORTS = [
  { key: "featured", label: "Featured" },
  { key: "newest", label: "Newest" },
  { key: "low", label: "Price: low to high" },
  { key: "high", label: "Price: high to low" },
  { key: "rating", label: "Top rated" },
  { key: "discount", label: "Biggest discount" },
];

const discountPct = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

const matches = (p, f) => {
  if (f.gender.length && !f.gender.some((g) => p.genders.includes(g))) return false;
  if (f.type.length && !f.type.includes(p.type)) return false;
  if (f.occasion.length && !f.occasion.some((o) => p.occasions.includes(o))) return false;
  if (f.color.length && !f.color.includes(p.color)) return false;
  if (f.size.length && !f.size.some((s) => p.sizes.includes(s))) return false;
  if (f.price.length && !f.price.some((k) => {
    const b = PRICES.find((x) => x.key === k);
    return p.price >= b.min && p.price <= b.max;
  })) return false;
  if (f.offer.length) {
    const ok = f.offer.some((o) => (o === "On sale" ? p.mrp > p.price : p.isNew));
    if (!ok) return false;
  }
  return true;
};

const sortProducts = (list, sort) => {
  const l = [...list];
  switch (sort) {
    case "newest": return l.sort((a, b) => a.addedOn - b.addedOn);
    case "low": return l.sort((a, b) => a.price - b.price);
    case "high": return l.sort((a, b) => b.price - a.price);
    case "rating": return l.sort((a, b) => b.rating - a.rating);
    case "discount": return l.sort((a, b) => discountPct(b) - discountPct(a));
    default: return l.sort((a, b) => b.reviews - a.reviews);
  }
};

/* --------------------------------- sidebar --------------------------------- */

const FilterGroup = ({ group, filters, counts, onToggle }) => {
  const [open, setOpen] = useState(true);
  const selected = filters[group.key];

  return (
    <div className="border-b border-black/15 py-4">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between font-jost italic font-semibold uppercase tracking-wide outline-none focus:outline-none"
      >
        <span>
          {group.title}
          {selected.length > 0 && <span className="ml-2 text-[#0B7A55] text-sm">({selected.length})</span>}
        </span>
        <LuChevronDown className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="mt-3">
          {/* sizes -> pill grid */}
          {group.key === "size" && (
            <div className="grid grid-cols-5 gap-2">
              {group.options.map((s) => {
                const on = selected.includes(s);
                const disabled = counts[s] === 0 && !on;
                return (
                  <button
                    key={s}
                    disabled={disabled}
                    onClick={() => onToggle("size", s)}
                    className={`font-inter text-xs py-1.5 rounded-full border transition-colors outline-none focus:outline-none ${
                      on
                        ? "bg-[#0B7A55] border-[#0B7A55] text-white"
                        : disabled
                        ? "border-black/10 text-black/25 line-through cursor-not-allowed"
                        : "border-black/30 hover:border-[#0B7A55] hover:text-[#0B7A55]"
                    }`}
                  >
                    {s.replace("UK ", "")}
                  </button>
                );
              })}
            </div>
          )}

          {/* colours -> swatches */}
          {group.key === "color" && (
            <div className="flex flex-wrap gap-3">
              {COLORS.map((c) => {
                const on = selected.includes(c.name);
                const disabled = counts[c.name] === 0 && !on;
                return (
                  <button
                    key={c.name}
                    title={c.name}
                    disabled={disabled}
                    onClick={() => onToggle("color", c.name)}
                    className={`relative h-7 w-7 rounded-full border transition-all outline-none focus:outline-none ${
                      on ? "ring-2 ring-offset-2 ring-[#0B7A55] border-black/20" : "border-black/25 hover:scale-110"
                    } ${disabled ? "opacity-25 cursor-not-allowed" : ""}`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {on && (
                      <LuCheck
                        className={`absolute inset-0 m-auto text-sm ${c.name === "White" ? "text-black" : "text-white"}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* everything else -> checkboxes */}
          {!["size", "color"].includes(group.key) && (
            <ul className="flex flex-col gap-2">
              {group.options.map((opt) => {
                const on = selected.includes(opt);
                const n = counts[opt];
                const disabled = n === 0 && !on;
                return (
                  <li key={opt}>
                    <label
                      className={`flex items-center justify-between font-inter text-sm cursor-pointer ${
                        disabled ? "opacity-30 cursor-not-allowed" : "hover:text-[#0B7A55]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={on}
                          disabled={disabled}
                          onChange={() => onToggle(group.key, opt)}
                          className="peer sr-only"
                        />
                        <span
                          className={`h-4 w-4 border flex items-center justify-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#0B7A55] ${
                            on ? "bg-[#0B7A55] border-[#0B7A55]" : "border-black/40 bg-white"
                          }`}
                        >
                          {on && <LuCheck className="text-white text-xs" />}
                        </span>
                        {group.key === "price" ? priceLabel(opt) : opt}
                      </span>
                      <span className="text-black/40 text-xs">{n}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

/* ------------------------------- product card ------------------------------- */

const ProductCard = ({ p, wished, onWish }) => {
  const off = discountPct(p);
  const [added, setAdded] = useState(false);
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden bg-[#F2F2F2]">
        <Link to={`/product/${p.id}`} aria-label={`View ${p.name}`}>
          <ImgSlot
            desc={p.desc}
            className="aspect-[4/5] w-full group-hover:scale-105 transition-transform duration-300 ease-out"
          />
        </Link>
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {p.isNew && <span className="bg-black text-white font-jost italic text-xs px-3 py-1 rounded-full">New</span>}
          {off > 0 && <span className="bg-[#0B7A55] text-white font-jost italic text-xs px-3 py-1 rounded-full">{off}% off</span>}
        </div>
        <button
          onClick={() => onWish(p.id)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 bg-white p-2 rounded-full transition-colors outline-none focus:outline-none ${
            wished ? "text-[#0B7A55]" : "hover:text-[#0B7A55]"
          }`}
        >
          <LuHeart className={wished ? "fill-current" : ""} />
        </button>
        <button onClick={() => setAdded(true)} className="absolute bottom-0 left-0 w-full bg-[#0B7A55] text-white font-jost italic py-2 translate-y-full group-hover:translate-y-0 [@media(hover:none)]:translate-y-0 transition-transform duration-200 ease-out">
          {added ? "Added to Cart ✓" : "Add to Cart"}
        </button>
      </div>

      <div className="mt-3">
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <span className="font-inter text-xs uppercase tracking-wider text-[#0B7A55]">{p.type}</span>
          <span className="flex items-center gap-1 font-inter text-xs">
            <LuStar className="fill-current text-[#0B7A55]" /> {p.rating}
            <span className="text-black/40">({p.reviews})</span>
          </span>
        </div>
        <Link to={`/product/${p.id}`} className="font-jost italic font-medium leading-tight mt-0.5 block hover:text-[#0B7A55]">{p.name}</Link>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="font-inter text-sm font-medium">{fmt(p.price)}</span>
          {off > 0 && <span className="font-inter text-xs text-black/40 line-through">{fmt(p.mrp)}</span>}
        </div>
      </div>
    </div>
  );
};

/* ---------------------------------- page ---------------------------------- */

const ListingInner = ({ category }) => {
  const preset = useMemo(() => getPreset(category), [category]);
  const [filters, setFilters] = useState(() => ({ ...emptyFilters(), ...preset.filters }));
  const [sort, setSort] = useState("featured");
  const [wishlist, setWishlist] = useState(new Set());
  const [filtersOpen, setFiltersOpen] = useState(false); // below lg only

  const toggle = (group, val) =>
    setFilters((f) => ({
      ...f,
      [group]: f[group].includes(val) ? f[group].filter((v) => v !== val) : [...f[group], val],
    }));

  const clearAll = () => setFilters(emptyFilters());

  const toggleWish = (id) =>
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const results = useMemo(
    () => sortProducts(PRODUCTS.filter((p) => matches(p, filters)), sort),
    [filters, sort]
  );

  // option counts: "if I also picked this option, how many products would show?"
  const counts = useMemo(() => {
    const out = {};
    GROUPS.forEach((g) => {
      out[g.key] = {};
      g.options.forEach((opt) => {
        out[g.key][opt] = PRODUCTS.filter((p) =>
          matches(p, { ...filters, [g.key]: [opt] })
        ).length;
      });
    });
    return out;
  }, [filters]);

  const applied = GROUPS.flatMap((g) => filters[g.key].map((v) => ({ group: g.key, val: v })));

  return (
    <main className="min-h-screen bg-[#E5E5E5] pt-16 pb-20">
      {/* Header row: heading | pills (scrollable) | clear + count + sort */}
      <div className="flex flex-wrap items-center gap-3 mb-6 px-4 lg:flex-nowrap lg:gap-6 lg:px-6">
        <div className="w-full shrink-0 lg:w-auto">
          <div className="font-jost italic font-light uppercase tracking-wider text-base lg:text-[1.2rem] text-[#0B7A55] leading-none mb-1">
            {preset.eyebrow}
          </div>
          <h1 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none">{preset.title}</h1>
        </div>

        <div className={`order-last basis-full min-w-0 overflow-x-auto overflow-y-hidden [scrollbar-width:thin] py-1 lg:order-none lg:basis-0 lg:flex-1 ${applied.length ? "" : "hidden lg:block"}`}>
          <div className="flex flex-nowrap items-center gap-2 w-max">
            {applied.map(({ group, val }) => (
              <span
                key={`${group}-${val}`}
                className="shrink-0 whitespace-nowrap flex items-center gap-2 font-inter text-sm bg-[#0B7A55]/10 text-[#0B7A55] border border-[#0B7A55]/30 rounded-full pl-3 pr-1.5 py-1"
              >
                {pillLabel(group, val)}
                <button
                  onClick={() => toggle(group, val)}
                  aria-label={`Remove ${pillLabel(group, val)} filter`}
                  className="rounded-full p-0.5 hover:bg-[#0B7A55] hover:text-white transition-colors outline-none focus:outline-none"
                >
                  <LuX />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center gap-3 lg:w-auto lg:shrink-0 lg:flex-nowrap lg:gap-4">
          <button
            onClick={() => setFiltersOpen(true)}
            className="flex items-center gap-2 font-jost italic font-semibold uppercase text-sm border border-black/20 rounded-full px-3 py-1.5 lg:hidden"
          >
            <LuSlidersHorizontal /> Filters
          </button>
          {applied.length > 0 && (
            <button
              onClick={clearAll}
              className="font-jost italic text-sm underline underline-offset-4 whitespace-nowrap hover:text-[#0B7A55] transition-colors outline-none focus:outline-none"
            >
              Clear all
            </button>
          )}
          <span className="font-inter text-sm text-black/60 whitespace-nowrap">
            {results.length} {results.length === 1 ? "product" : "products"}
          </span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="ml-auto lg:ml-0 font-inter text-sm border border-black/20 rounded-full px-3 py-1.5 bg-transparent outline-none focus:outline-none focus:border-[#0B7A55] cursor-pointer"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[16rem_1fr] gap-6 items-start px-4 lg:pl-0 lg:pr-6">
        {/* Full-screen panel below lg, sticky sidebar from lg */}
        <aside
          className={`px-5 pb-2 [scrollbar-width:thin] ${
            filtersOpen ? "fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-[#E5E5E5]" : "hidden"
          } lg:block lg:sticky lg:top-[4.25rem] lg:bottom-auto lg:z-auto lg:max-h-[calc(100vh-4.75rem)] lg:overflow-y-auto lg:border-r lg:border-black/10 lg:bg-white/60`}
        >
          <div className="flex items-center justify-between py-3 border-b border-black">
            <span className="flex items-center gap-2 font-jost italic font-semibold uppercase">
              <LuSlidersHorizontal /> Filters
            </span>
            <div className="flex items-center gap-4">
              {applied.length > 0 && (
                <button
                  onClick={clearAll}
                  className="font-inter text-xs text-[#0B7A55] hover:underline outline-none focus:outline-none"
                >
                  Reset
                </button>
              )}
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters" className="lg:hidden">
                <LuX size={22} />
              </button>
            </div>
          </div>
          {GROUPS.map((g) => (
            <FilterGroup key={g.key} group={g} filters={filters} counts={counts[g.key]} onToggle={toggle} />
          ))}
          <button
            onClick={() => setFiltersOpen(false)}
            className="sticky bottom-3 mt-4 w-full rounded-full bg-[#0B7A55] py-2 font-jost italic text-white lg:hidden"
          >
            Show {results.length} {results.length === 1 ? "product" : "products"}
          </button>
        </aside>

        <section className="min-w-0">
          {results.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10">
              {results.map((p) => (
                <ProductCard key={p.id} p={p} wished={wishlist.has(p.id)} onWish={toggleWish} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center text-center gap-4 px-4 py-20 bg-white/60">
              <ImgSlot
                desc="No-results illustration: a minimal line drawing of a magnifying glass over a single shoe outline, black outline with one green accent stroke, on a transparent background."
                className="h-40 w-40 !bg-transparent"
              />
              <h2 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none">no pairs found.</h2>
              <p className="font-inter font-light text-black/70 max-w-sm">
                Nothing matches all of those filters. Try removing a few.
              </p>
              <button
                onClick={clearAll}
                className="font-jost italic flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B7A55] text-white hover:bg-black transition-colors outline-none focus:outline-none"
              >
                Clear all filters <LuArrowRight />
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

// `key` remounts the page when the route changes, so filters reset to the new preset
const Listing = () => {
  const { category } = useParams();
  return <ListingInner key={category ?? "all"} category={category} />;
};

export default Listing;