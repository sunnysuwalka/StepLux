import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  LuCheck,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuHeart,
  LuMinus,
  LuPlus,
  LuRotateCcw,
  LuRuler,
  LuShieldCheck,
  LuShoppingBag,
  LuStar,
  LuTruck,
  LuX,
} from "react-icons/lu";

/* ----------------------------- helpers / ui ----------------------------- */

const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;
const discountPct = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

const ImgSlot = ({ desc, className = "" }) => (
  <div
    className={`flex items-center justify-center text-center p-4 overflow-hidden bg-[#d6d6d6] border border-dashed border-black/30 font-inter text-xs italic text-black/60 ${className}`}
  >
    {desc}
  </div>
);

/* ------------------------------ hardcoded data ------------------------------ */
// TODO: replace with API data (GET /products/:id). Same shape as the listing page, plus the detail fields below.

const COLOR_HEX = {
  White: "#FFFFFF", Black: "#111111", Brown: "#6B4226", Tan: "#C69C6D",
  Maroon: "#7A1F2B", Grey: "#9A9A9A", Green: "#0B7A55", Pink: "#E8A0B4",
};

const PRODUCTS = [
  {
    id: 1, name: "Court Classic Sneaker", type: "Sneakers", genders: ["Men", "Women"],
    color: "White", colors: ["White", "Black", "Green"],
    sizes: ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9"], unavailable: ["UK 5"],
    price: 3499, mrp: 4299, isNew: false, rating: 4.6, reviews: 312, stock: 14,
    shortDesc: "A clean low-top court sneaker in full-grain leather with a cushioned insole and a green heel tab.",
    description:
      "The Court Classic is built for everyday miles. A full-grain leather upper keeps its shape, the padded collar and cushioned insole stay comfortable all day, and the cupsole is stitched, not just glued, so it lasts. It pairs with jeans, chinos or shorts equally well.",
    highlights: ["Full-grain leather upper", "Cushioned memory-foam insole", "Stitched rubber cupsole", "Breathable cotton lining"],
    details: { Material: "Full-grain leather", Sole: "Rubber cupsole", Closure: "Lace-up", Lining: "Breathable cotton", Fit: "True to size", Origin: "Made in India" },
    care: "Wipe with a damp cloth and let air dry away from direct heat. Use a leather conditioner every few weeks. Stuff with paper when storing.",
  },
  { id: 2, name: "Street Runner Sneaker", type: "Sneakers", genders: ["Men"], color: "Black", colors: ["Black", "Grey"], sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"], unavailable: [], price: 2799, mrp: 3499, isNew: true, rating: 4.4, reviews: 188, stock: 22, shortDesc: "Lightweight mesh runner with a responsive midsole.", description: "A breathable mesh runner with a responsive EVA midsole and a grippy outsole for daily runs and city walks.", highlights: ["Breathable mesh upper", "Responsive EVA midsole", "Grippy rubber outsole"], details: { Material: "Engineered mesh", Sole: "EVA + rubber", Closure: "Lace-up", Fit: "True to size" }, care: "Hand wash with mild soap and air dry. Do not machine wash." },
  { id: 3, name: "Derby Formal Shoe", type: "Formal Shoes", genders: ["Men"], color: "Black", colors: ["Black", "Brown"], sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"], unavailable: ["UK 10"], price: 3999, mrp: 4999, isNew: false, rating: 4.7, reviews: 421, stock: 9, shortDesc: "A polished leather derby for the office and occasions.", description: "A classic derby in smooth leather with a Goodyear-style welt look, a cushioned footbed and a slim profile that works with suits and chinos.", highlights: ["Smooth calf-leather upper", "Cushioned footbed", "Slip-resistant sole"], details: { Material: "Calf leather", Sole: "TPR", Closure: "Lace-up", Fit: "True to size" }, care: "Polish regularly and use a shoe tree to hold the shape." },
  { id: 5, name: "Suede Penny Loafer", type: "Loafers", genders: ["Men"], color: "Tan", colors: ["Tan", "Brown"], sizes: ["UK 6", "UK 7", "UK 8", "UK 9"], unavailable: [], price: 2999, mrp: 3599, isNew: false, rating: 4.3, reviews: 140, stock: 11, shortDesc: "Soft suede penny loafer with a flexible sole.", description: "Soft suede with a flexible sole and a padded insole. Slip them on and go.", highlights: ["Soft suede upper", "Padded insole", "Flexible sole"], details: { Material: "Suede", Sole: "Rubber", Closure: "Slip-on", Fit: "True to size" }, care: "Brush with a suede brush and use a protector spray." },
  { id: 7, name: "Block Heel Sandal", type: "Heels", genders: ["Women"], color: "Tan", colors: ["Tan", "Black"], sizes: ["UK 3", "UK 4", "UK 5", "UK 6", "UK 7"], unavailable: [], price: 2499, mrp: 3199, isNew: false, rating: 4.5, reviews: 230, stock: 6, shortDesc: "A stable block-heel sandal with an adjustable ankle strap.", description: "A 2.5-inch block heel that stays stable all evening, with a cushioned footbed and an adjustable ankle strap.", highlights: ["2.5-inch block heel", "Adjustable ankle strap", "Cushioned footbed"], details: { Material: "Faux leather", Sole: "TPR", Closure: "Buckle", Fit: "True to size" }, care: "Wipe clean with a soft cloth." },
  { id: 12, name: "Chelsea Ankle Boot", type: "Boots", genders: ["Men"], color: "Brown", colors: ["Brown", "Black"], sizes: ["UK 7", "UK 8", "UK 9", "UK 10"], unavailable: [], price: 4299, mrp: 5299, isNew: true, rating: 4.8, reviews: 112, stock: 7, shortDesc: "Leather Chelsea boot with elastic side panels.", description: "A sleek leather Chelsea boot with elastic side panels, a pull tab and a durable lug sole.", highlights: ["Genuine leather", "Elastic side panels", "Lug sole"], details: { Material: "Leather", Sole: "Rubber lug", Closure: "Pull-on", Fit: "True to size" }, care: "Condition the leather regularly." },
  { id: 14, name: "Embroidered Mojari", type: "Ethnic", genders: ["Men", "Women"], color: "Maroon", colors: ["Maroon", "Tan"], sizes: ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9"], unavailable: [], price: 1999, mrp: 2499, isNew: false, rating: 4.7, reviews: 267, stock: 18, shortDesc: "Handcrafted mojari with gold thread embroidery.", description: "Handcrafted by artisans with gold thread embroidery and a cushioned insole so they are comfortable for a full wedding day.", highlights: ["Handcrafted by artisans", "Gold thread embroidery", "Cushioned insole"], details: { Material: "Leather + thread", Sole: "Leather", Closure: "Slip-on", Fit: "True to size" }, care: "Dry clean the embroidery only. Store in a cloth bag." },
  { id: 15, name: "Handcrafted Kolhapuri", type: "Ethnic", genders: ["Men", "Women"], color: "Tan", colors: ["Tan", "Brown"], sizes: ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9"], unavailable: [], price: 1799, mrp: 1999, isNew: true, rating: 4.5, reviews: 134, stock: 25, shortDesc: "Hand-braided leather Kolhapuri chappal.", description: "Hand-stitched and braided leather that softens with every wear.", highlights: ["Vegetable-tanned leather", "Hand-braided straps", "Flat durable sole"], details: { Material: "Vegetable-tanned leather", Sole: "Leather", Closure: "Slip-on", Fit: "True to size" }, care: "Wipe clean and avoid soaking in water." },
];

const REVIEWS = [
  { name: "Aarav M.", rating: 5, date: "12 Dec 2026", title: "Perfect fit, great leather", text: "Ordered my usual size and it fit perfectly from day one. No break-in time and the leather feels premium for the price.", verified: true },
  { name: "Simran K.", rating: 4, date: "3 Dec 2026", title: "Comfortable and good looking", text: "Very comfortable for long days. Took one star off because the colour is a little lighter than in the photos.", verified: true },
  { name: "Rohit S.", rating: 5, date: "21 Nov 2026", title: "Easy exchange too", text: "Had to exchange for a half size up. The process took two days and support was quick to reply.", verified: true },
];
const BREAKDOWN = { 5: 68, 4: 20, 3: 7, 2: 3, 1: 2 }; // percentages

const SIZE_GUIDE = [
  { uk: "UK 5", eu: "38", cm: "24.0" }, { uk: "UK 6", eu: "39", cm: "24.6" },
  { uk: "UK 7", eu: "40", cm: "25.4" }, { uk: "UK 8", eu: "41", cm: "26.0" },
  { uk: "UK 9", eu: "42", cm: "26.7" }, { uk: "UK 10", eu: "43", cm: "27.3" },
];

// five gallery views generated from the product + colour
const buildViews = (p, color) => [
  `Main image: ${color.toLowerCase()} ${p.name.toLowerCase()} in clean side profile, toe pointing left, soft grounded shadow on a light grey seamless studio backdrop, even studio lighting.`,
  `Angle image: the same ${color.toLowerCase()} ${p.name.toLowerCase()} from a 3/4 front angle, showing the toe box and the lacing or strap detail, light grey backdrop.`,
  `Top-down image: a pair of ${color.toLowerCase()} ${p.name.toLowerCase()} seen directly from above, placed side by side, showing the full upper shape, light grey backdrop.`,
  `Sole image: the outsole of the ${p.name.toLowerCase()} tilted toward the camera to show the tread pattern and heel, light grey backdrop.`,
  `Lifestyle image: a model's feet wearing the ${color.toLowerCase()} ${p.name.toLowerCase()} on a sunlit city pavement, cropped at the knee, shallow depth of field.`,
];

/* -------------------------------- sub parts -------------------------------- */

const Stars = ({ value, size = "text-sm" }) => (
  <span className={`flex gap-0.5 text-[#0B7A55] ${size}`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <LuStar key={i} className={i <= Math.round(value) ? "fill-current" : "opacity-30"} />
    ))}
  </span>
);

const Accordion = ({ title, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-black/15">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-4 font-jost italic font-semibold uppercase tracking-wide outline-none focus:outline-none"
      >
        {title}
        <LuChevronDown className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="pb-4 font-inter font-light text-sm text-black/80 leading-relaxed">{children}</div>}
    </div>
  );
};

const MiniCard = ({ p }) => (
  <Link to={`/product/${p.id}`} className="group block min-w-0">
    <div className="relative overflow-hidden bg-[#F2F2F2]">
      <ImgSlot
        desc={`Product image: transparent PNG of a ${p.color.toLowerCase()} ${p.name.toLowerCase()}, 3/4 side angle, soft grounded shadow.`}
        className="aspect-[4/5] w-full group-hover:scale-105 transition-transform duration-300 ease-out"
      />
      {discountPct(p) > 0 && (
        <span className="absolute top-3 left-3 bg-[#0B7A55] text-white font-jost italic text-xs px-3 py-1 rounded-full">
          {discountPct(p)}% off
        </span>
      )}
    </div>
    <div className="mt-3">
      <div className="font-inter text-xs uppercase tracking-wider text-[#0B7A55]">{p.type}</div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center sm:gap-2">
        <h3 className="font-jost italic font-medium leading-tight">{p.name}</h3>
        <span className="font-inter text-sm shrink-0">{fmt(p.price)}</span>
      </div>
    </div>
  </Link>
);

/* ---------------------------------- page ---------------------------------- */

const ProductDetailInner = ({ product }) => {
  const navigate = useNavigate();
  const [color, setColor] = useState(product.color);
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [wished, setWished] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [delivery, setDelivery] = useState(null); // { ok, msg }
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const views = useMemo(() => buildViews(product, color), [product, color]);
  const off = discountPct(product);
  const lowStock = product.stock <= 5;

  const pickColor = (c) => {
    setColor(c);
    setImgIdx(0);
  };
  const pickSize = (s) => {
    setSize(s);
    setSizeError(false);
  };

  const addToCart = (goToCart = false) => {
    if (!size) {
      setSizeError(true);
      return;
    }
    // TODO: dispatch { id, color, size, qty } to your cart store here
    setToast(goToCart ? "Added to cart. Taking you to your cart…" : `${product.name} (${size}) added to cart`);
    if (goToCart) navigate("/cart");
  };

  const checkPin = () => {
    if (!/^\d{6}$/.test(pin)) {
      setDelivery({ ok: false, msg: "Enter a valid 6-digit pincode" });
      return;
    }
    // TODO: replace with a real serviceability API call
    setDelivery({ ok: true, msg: "Delivery by Tue, 29 Dec · Free shipping · Cash on delivery available" });
  };

  const similar = useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id)
        .sort((a, b) => Number(b.type === product.type) - Number(a.type === product.type))
        .slice(0, 4),
    [product]
  );

  return (
    <main className="min-h-screen bg-[#E5E5E5] pt-20 lg:pt-24 pb-20 px-4 sm:px-6">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 font-inter text-xs text-black/60 mb-5">
        <Link to="/" className="hover:text-[#0B7A55]">Home</Link>
        <LuChevronRight />
        <Link to={`/${product.genders[0] === "Men" ? "man" : product.genders[0].toLowerCase()}`} className="hover:text-[#0B7A55]">
          {product.genders[0]}
        </Link>
        <LuChevronRight />
        <Link to={`/${product.type.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-[#0B7A55]">
          {product.type}
        </Link>
        <LuChevronRight />
        <span className="text-black">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-6 lg:gap-10 items-start">
        {/* LEFT: gallery */}
        <div className="flex min-w-0 flex-col-reverse gap-3 sm:flex-row sm:gap-4">
          {/* thumbs */}
          <div className="grid grid-cols-5 gap-2 sm:flex sm:w-20 sm:shrink-0 sm:flex-col sm:gap-3">
            {views.map((v, i) => (
              <button
                key={i}
                onClick={() => setImgIdx(i)}
                aria-label={`View image ${i + 1}`}
                className={`border-2 transition-colors outline-none focus:outline-none ${
                  imgIdx === i ? "border-[#0B7A55]" : "border-transparent hover:border-black/30"
                }`}
              >
                <ImgSlot desc={`Thumb ${i + 1}`} className="aspect-square w-full !p-1 !text-[9px]" />
              </button>
            ))}
          </div>

          {/* main image */}
          <div className="relative min-w-0 flex-1 bg-[#F2F2F2] overflow-hidden group">
            <ImgSlot desc={views[imgIdx]} className="aspect-[4/5] w-full" />
            <div className="absolute top-4 left-4 flex flex-col items-start gap-1.5">
              {product.isNew && <span className="bg-black text-white font-jost italic text-xs px-3 py-1 rounded-full">New</span>}
              {off > 0 && <span className="bg-[#0B7A55] text-white font-jost italic text-xs px-3 py-1 rounded-full">{off}% off</span>}
            </div>
            <button
              onClick={() => setImgIdx((i) => (i - 1 + views.length) % views.length)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100 hover:text-[#0B7A55] transition-all outline-none focus:outline-none"
            >
              <LuChevronLeft />
            </button>
            <button
              onClick={() => setImgIdx((i) => (i + 1) % views.length)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100 hover:text-[#0B7A55] transition-all outline-none focus:outline-none"
            >
              <LuChevronRight />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {views.map((_, i) => (
                <span key={i} className={`h-[5px] rounded-full transition-all ${imgIdx === i ? "w-6 bg-[#0B7A55]" : "w-[5px] bg-black/30"}`} />
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: buy box (sticky on large screens) */}
        <aside className="min-w-0 bg-white p-4 sm:p-6 flex flex-col gap-5 lg:sticky lg:top-[4.25rem] lg:max-h-[calc(100vh-4.75rem)] lg:overflow-y-auto [scrollbar-width:thin]">
          <div>
            <div className="font-inter text-xs uppercase tracking-wider text-[#0B7A55]">{product.type}</div>
            <h1 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none mt-1">{product.name}</h1>
            <p className="font-inter font-light text-sm text-black/70 mt-2">{product.shortDesc}</p>
            <a href="#reviews" className="inline-flex items-center gap-2 mt-3 font-inter text-sm hover:text-[#0B7A55]">
              <Stars value={product.rating} />
              <span className="font-medium">{product.rating}</span>
              <span className="text-black/50 underline underline-offset-4">{product.reviews} reviews</span>
            </a>
          </div>

          {/* price */}
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-jost italic font-semibold text-3xl leading-none">{fmt(product.price)}</span>
            {off > 0 && (
              <>
                <span className="font-inter text-sm text-black/40 line-through">{fmt(product.mrp)}</span>
                <span className="font-inter text-sm text-[#0B7A55] font-medium">{off}% off</span>
              </>
            )}
            <span className="font-inter text-xs text-black/50 ml-auto">Incl. all taxes</span>
          </div>

          {/* colour */}
          <div>
            <div className="font-jost italic font-semibold uppercase text-sm tracking-wide mb-2">
              Colour: <span className="font-inter not-italic normal-case font-normal text-black/70">{color}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((c) => (
                <button
                  key={c}
                  title={c}
                  onClick={() => pickColor(c)}
                  className={`relative h-8 w-8 rounded-full border transition-all outline-none focus:outline-none ${
                    color === c ? "ring-2 ring-offset-2 ring-[#0B7A55] border-black/20" : "border-black/25 hover:scale-110"
                  }`}
                  style={{ backgroundColor: COLOR_HEX[c] }}
                >
                  {color === c && (
                    <LuCheck className={`absolute inset-0 m-auto text-sm ${c === "White" ? "text-black" : "text-white"}`} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* size */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-jost italic font-semibold uppercase text-sm tracking-wide">
                Size: <span className="font-inter not-italic normal-case font-normal text-black/70">{size ?? "select"}</span>
              </span>
              <button
                onClick={() => setGuideOpen(true)}
                className="flex items-center gap-1 font-inter text-xs text-[#0B7A55] hover:underline outline-none focus:outline-none"
              >
                <LuRuler /> Size guide
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((s) => {
                const out = product.unavailable.includes(s);
                const on = size === s;
                return (
                  <button
                    key={s}
                    disabled={out}
                    onClick={() => pickSize(s)}
                    className={`font-inter text-sm py-2 rounded-full border transition-colors outline-none focus:outline-none ${
                      on
                        ? "bg-[#0B7A55] border-[#0B7A55] text-white"
                        : out
                        ? "border-black/10 text-black/25 line-through cursor-not-allowed"
                        : sizeError
                        ? "border-red-500 hover:border-[#0B7A55] hover:text-[#0B7A55]"
                        : "border-black/30 hover:border-[#0B7A55] hover:text-[#0B7A55]"
                    }`}
                  >
                    {s.replace("UK ", "")}
                  </button>
                );
              })}
            </div>
            {sizeError && <p className="font-inter text-xs text-red-600 mt-2">Please select a size to continue.</p>}
            {lowStock && <p className="font-inter text-xs text-[#0B7A55] mt-2">Only {product.stock} pairs left in stock.</p>}
          </div>

          {/* qty + CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center border border-black/20 rounded-full">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty === 1}
                aria-label="Decrease quantity"
                className="p-3 hover:text-[#0B7A55] disabled:opacity-30 disabled:hover:text-inherit outline-none focus:outline-none"
              >
                <LuMinus />
              </button>
              <span className="font-inter text-sm w-6 text-center">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                disabled={qty === 10}
                aria-label="Increase quantity"
                className="p-3 hover:text-[#0B7A55] disabled:opacity-30 disabled:hover:text-inherit outline-none focus:outline-none"
              >
                <LuPlus />
              </button>
            </div>
            <button
              onClick={() => addToCart(false)}
              className="flex-1 whitespace-nowrap font-jost italic flex items-center justify-center gap-2 px-2 sm:px-4 py-3 rounded-full bg-[#0B7A55] text-white hover:bg-black transition-colors outline-none focus:outline-none"
            >
              <LuShoppingBag /> Add to cart
            </button>
            <button
              onClick={() => setWished((w) => !w)}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              className={`p-3 rounded-full border transition-colors outline-none focus:outline-none ${
                wished ? "border-[#0B7A55] text-[#0B7A55]" : "border-black/20 hover:border-[#0B7A55] hover:text-[#0B7A55]"
              }`}
            >
              <LuHeart className={wished ? "fill-current" : ""} />
            </button>
          </div>
          <button
            onClick={() => addToCart(true)}
            className="font-jost italic -mt-2 px-4 py-3 rounded-full border border-black text-black hover:bg-black hover:text-white transition-colors outline-none focus:outline-none"
          >
            Buy now
          </button>

          {/* delivery */}
          <div className="bg-[#F2F2F2] p-4">
            <div className="flex items-center gap-2 font-jost italic font-semibold uppercase text-sm tracking-wide mb-2">
              <LuTruck className="text-[#0B7A55]" /> Check delivery
            </div>
            <div className="flex border border-black/20 rounded-full p-1 bg-white">
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
                onKeyDown={(e) => e.key === "Enter" && checkPin()}
                inputMode="numeric"
                placeholder="Enter pincode"
                className="flex-1 min-w-0 px-3 font-inter text-sm bg-transparent outline-none focus:outline-none"
              />
              <button
                onClick={checkPin}
                className="font-jost italic text-sm px-4 py-1 rounded-full bg-black text-white hover:bg-[#0B7A55] transition-colors outline-none focus:outline-none"
              >
                Check
              </button>
            </div>
            {delivery && (
              <p className={`font-inter text-xs mt-2 pl-3 ${delivery.ok ? "text-[#0B7A55]" : "text-red-600"}`}>{delivery.msg}</p>
            )}
          </div>

          {/* trust */}
          <div className="grid grid-cols-3 gap-3 font-inter text-xs text-black/70 text-center">
            <span className="flex flex-col items-center gap-1"><LuRotateCcw className="text-[#0B7A55] text-lg" /> 30-day returns</span>
            <span className="flex flex-col items-center gap-1"><LuShieldCheck className="text-[#0B7A55] text-lg" /> Quality assured</span>
            <span className="flex flex-col items-center gap-1"><LuTruck className="text-[#0B7A55] text-lg" /> Free shipping ₹1,999+</span>
          </div>
        </aside>
      </div>

      {/* Info accordions + highlights */}
      <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-6 lg:gap-10 mt-14 items-start">
        <div className="min-w-0">
          <h2 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none mb-4">product details.</h2>
          <Accordion title="Description" defaultOpen>
            <p>{product.description}</p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2"><LuCheck className="shrink-0 text-[#0B7A55]" /> {h}</li>
              ))}
            </ul>
          </Accordion>
          <Accordion title="Specifications">
            <dl className="grid grid-cols-[6rem_1fr] sm:grid-cols-[8rem_1fr] gap-y-2">
              {Object.entries(product.details).map(([k, v]) => (
                <React.Fragment key={k}>
                  <dt className="text-black/50">{k}</dt>
                  <dd>{v}</dd>
                </React.Fragment>
              ))}
            </dl>
          </Accordion>
          <Accordion title="Care instructions">{product.care}</Accordion>
          <Accordion title="Shipping & returns">
            Free shipping on orders above ₹1,999, otherwise ₹99. Orders ship within 24 hours. Return or exchange within 30
            days as long as the pair is unworn and in its original box.
          </Accordion>
        </div>
        <ImgSlot
          desc="Detail image: an extreme close-up of the shoe's stitching and leather grain at the toe box, shot with a macro lens and a very shallow depth of field, warm side light, with a small green heel-tab detail softly visible in the background."
          className="aspect-[4/3] w-full"
        />
      </section>

      {/* Reviews */}
      <section id="reviews" className="mt-16 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <h2 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none">ratings &amp; reviews.</h2>
          <button onClick={() => window.alert("Reviews are available in this showcase. Thank you for your interest!")} className="font-jost italic text-sm px-4 py-1.5 rounded-full border border-black hover:bg-black hover:text-white transition-colors outline-none focus:outline-none">
            Write a review
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[18rem_1fr] gap-6 md:gap-10 items-start">
          {/* summary */}
          <div className="bg-white p-4 sm:p-6">
            <div className="flex items-end gap-3">
              <span className="font-jost italic font-semibold text-[3rem] leading-none">{product.rating}</span>
              <div className="pb-1">
                <Stars value={product.rating} />
                <div className="font-inter text-xs text-black/50 mt-1">{product.reviews} reviews</div>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-5">
              {[5, 4, 3, 2, 1].map((n) => (
                <div key={n} className="flex items-center gap-2 font-inter text-xs">
                  <span className="w-3">{n}</span>
                  <LuStar className="fill-current text-[#0B7A55]" />
                  <div className="flex-1 h-[5px] bg-[#E5E5E5] rounded-full overflow-hidden">
                    <div className="h-full bg-[#0B7A55] rounded-full" style={{ width: `${BREAKDOWN[n]}%` }} />
                  </div>
                  <span className="w-8 text-right text-black/50">{BREAKDOWN[n]}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* list */}
          <div className="flex min-w-0 flex-col gap-4">
            {REVIEWS.map((r) => (
              <div key={r.name + r.date} className="bg-white p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <Stars value={r.rating} />
                  <span className="font-inter text-xs text-black/40">{r.date}</span>
                </div>
                <h3 className="font-jost italic font-semibold mt-2">{r.title}</h3>
                <p className="font-inter font-light text-sm mt-1">{r.text}</p>
                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <ImgSlot desc="Avatar: round headshot." className="h-9 w-9 rounded-full !p-0 !text-[0px]" />
                  <span className="font-jost italic font-medium">{r.name}</span>
                  {r.verified && (
                    <span className="flex items-center gap-1 font-inter text-xs text-[#0B7A55]">
                      <LuCheck /> Verified buyer
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Similar */}
      <section className="mt-16">
        <div className="mb-6">
          <div className="font-jost italic font-light uppercase tracking-wider text-base sm:text-[1.2rem] text-[#0B7A55]">complete the look</div>
          <h2 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none">you may also like.</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {similar.map((p) => (
            <MiniCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* Size guide modal */}
      {guideOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setGuideOpen(false)}
        >
          <div className="bg-white w-full max-w-md max-h-full overflow-y-auto p-4 sm:p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none">size guide.</h2>
              <button onClick={() => setGuideOpen(false)} aria-label="Close" className="p-1 hover:text-[#0B7A55] outline-none focus:outline-none">
                <LuX size={20} />
              </button>
            </div>
            <table className="w-full font-inter text-sm text-center">
              <thead>
                <tr className="border-b border-black">
                  <th className="py-2 font-jost italic uppercase">UK</th>
                  <th className="py-2 font-jost italic uppercase">EU</th>
                  <th className="py-2 font-jost italic uppercase">Foot (cm)</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_GUIDE.map((r) => (
                  <tr key={r.uk} className="border-b border-black/10">
                    <td className="py-2">{r.uk}</td>
                    <td className="py-2">{r.eu}</td>
                    <td className="py-2">{r.cm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="font-inter text-xs text-black/60 mt-4">
              Between two sizes? Pick the larger one. Measure your foot from heel to longest toe while standing.
            </p>
          </div>
        </div>
      )}

      {/* Toast */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[70] w-max max-w-[calc(100%-2rem)] flex items-center gap-2 bg-black text-white font-inter text-sm px-5 py-3 rounded-full transition-all duration-300 ease-out ${
          toast ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-4 invisible"
        }`}
      >
        <LuCheck className="shrink-0 text-[#0B7A55]" /> {toast}
      </div>
    </main>
  );
};

// `key` remounts the page when the id changes (e.g. clicking a similar product), resetting size/colour/gallery
const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => String(p.id) === id) ?? PRODUCTS[0];
  return <ProductDetailInner key={product.id} product={product} />;
};

export default ProductDetail;