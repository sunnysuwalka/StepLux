import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowLeft,
  LuArrowRight,
  LuHeart,
  LuMinus,
  LuPlus,
  LuTag,
  LuTrash2,
  LuTruck,
  LuShieldCheck,
  LuRotateCcw,
  LuX,
} from "react-icons/lu";

const FREE_SHIPPING_AT = 1999;
const SHIPPING_FEE = 99;
const PROMOS = { WELCOME10: 0.1, FESTIVE15: 0.15 };
const SIZES = ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];

const ImgSlot = ({ desc, className = "" }) => (
  <div
    className={`flex items-center justify-center text-center p-2 overflow-hidden bg-[#d6d6d6] border border-dashed border-black/30 font-inter text-[10px] leading-tight italic text-black/60 ${className}`}
  >
    {desc}
  </div>
);

const initialItems = [
  {
    id: 1,
    name: "Court Classic Sneaker",
    cat: "Sneakers",
    color: "White / Green",
    size: "UK 8",
    qty: 1,
    price: 3499,
    mrp: 4299,
    desc: "Cart thumbnail: transparent-background PNG of a clean white leather low-top sneaker with a green heel tab, 3/4 side angle, soft grounded shadow, on a light grey square.",
  },
  {
    id: 2,
    name: "Embroidered Mojari",
    cat: "Ethnic",
    color: "Maroon / Gold",
    size: "UK 7",
    qty: 2,
    price: 1999,
    mrp: 2499,
    desc: "Cart thumbnail: transparent PNG of a pair of maroon mojaris with gold thread embroidery, one shoe angled front-left, the other side-on, soft shadow, on a light grey square.",
  },
];

const suggestions = [
  { name: "Suede Penny Loafer", price: 2999, desc: "Product image: transparent PNG of a tan suede penny loafer, side profile with a slight tilt, soft shadow." },
  { name: "Everyday Comfort Slipper", price: 899, desc: "Product image: transparent PNG of a grey cushioned slip-on slipper, 3/4 angle showing the thick footbed, soft shadow." },
  { name: "Handcrafted Kolhapuri", price: 1799, desc: "Product image: transparent PNG of a tan hand-stitched Kolhapuri chappal, 3/4 top angle showing braided straps, soft shadow." },
  { name: "Chelsea Ankle Boot", price: 4299, desc: "Product image: transparent PNG of a dark brown leather Chelsea boot with elastic side panel, side profile, soft shadow." },
];

const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

const Cart = () => {
  const [items, setItems] = useState(initialItems);
  const [saved, setSaved] = useState([]);
  const [code, setCode] = useState("");
  const [promo, setPromo] = useState(null); // { code, rate }
  const [promoMsg, setPromoMsg] = useState("");

  const updateQty = (id, delta) =>
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: Math.min(10, Math.max(1, i.qty + delta)) } : i
      )
    );

  const updateSize = (id, size) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, size } : i)));

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const saveForLater = (id) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    setSaved((prev) => [...prev, item]);
    removeItem(id);
  };

  const moveToCart = (id) => {
    const item = saved.find((i) => i.id === id);
    if (!item) return;
    setItems((prev) => [...prev, item]);
    setSaved((prev) => prev.filter((i) => i.id !== id));
  };

  const applyPromo = () => {
    const c = code.trim().toUpperCase();
    if (PROMOS[c]) {
      setPromo({ code: c, rate: PROMOS[c] });
      setPromoMsg(`${c} applied`);
    } else {
      setPromo(null);
      setPromoMsg("Invalid code. Try WELCOME10");
    }
  };

  const removePromo = () => {
    setPromo(null);
    setPromoMsg("");
    setCode("");
  };

  const { count, subtotal, mrpTotal, discount, shipping, total } = useMemo(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const mrpTotal = items.reduce((s, i) => s + i.mrp * i.qty, 0);
    const discount = promo ? Math.round(subtotal * promo.rate) : 0;
    const afterDiscount = subtotal - discount;
    const shipping = items.length === 0 || afterDiscount >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
    return { count, subtotal, mrpTotal, discount, shipping, total: afterDiscount + shipping };
  }, [items, promo]);

  const remaining = Math.max(0, FREE_SHIPPING_AT - (subtotal - discount));
  const progress = Math.min(100, ((subtotal - discount) / FREE_SHIPPING_AT) * 100);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-[#E5E5E5] to-[#C4C4C4] pt-20 pb-20 px-4 sm:px-[5%] lg:pt-28 lg:px-[8%]">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
        <div>
          <div className="font-jost italic font-light uppercase tracking-wider text-base sm:text-[1.2rem] text-[#0B7A55]">
            {count} {count === 1 ? "item" : "items"}
          </div>
          <h1 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none">your cart.</h1>
        </div>
        <Link
          to="/"
          className="flex items-center gap-2 font-jost italic text-sm border-b border-black pb-1 hover:text-[#0B7A55] hover:border-[#0B7A55] transition-colors"
        >
          <LuArrowLeft /> Continue shopping
        </Link>
      </div>

      {items.length === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center text-center gap-4 px-4 py-20 bg-white/60">
          <ImgSlot
            desc="Empty-cart illustration: a minimal line drawing of an open shoe box with a single sneaker lace trailing out, black outline with one green accent stroke, on a transparent background."
            className="h-48 w-48 !bg-transparent"
          />
          <h2 className="font-jost italic font-semibold uppercase text-[2rem] sm:text-[2.5rem] leading-none">nothing here yet.</h2>
          <p className="font-inter font-light text-black/70 max-w-sm">
            Your cart is empty. Find a pair you love and it will show up here.
          </p>
          <Link
            to="/"
            className="font-jost italic flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B7A55] text-white hover:bg-black transition-colors"
          >
            Start shopping <LuArrowRight />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* LEFT: items */}
          <div className="min-w-0 lg:col-span-2 flex flex-col gap-4">
            {/* Free shipping bar */}
            <div className="bg-white p-4 sm:p-5">
              <div className="flex items-center gap-2 font-inter text-sm">
                <LuTruck className="shrink-0 text-[#0B7A55]" />
                {remaining > 0 ? (
                  <span>
                    Add <b>{fmt(remaining)}</b> more for <span className="text-[#0B7A55] font-medium">free shipping</span>
                  </span>
                ) : (
                  <span className="text-[#0B7A55] font-medium">You've unlocked free shipping 🎉</span>
                )}
              </div>
              <div className="h-[5px] w-full bg-[#E5E5E5] rounded-full mt-3 overflow-hidden">
                <div
                  className="h-full bg-[#0B7A55] rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Item rows */}
            {items.map((item) => (
              <div key={item.id} className="bg-white p-4 sm:p-5 flex gap-3 sm:gap-5 group">
                <Link to={`/product/${item.id === 2 ? 14 : 1}`} aria-label={`View ${item.name}`}><ImgSlot desc={item.desc} className="h-24 w-24 sm:h-36 sm:w-36 shrink-0" /></Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:gap-4">
                    <div>
                      <div className="font-inter text-xs uppercase tracking-wider text-[#0B7A55]">{item.cat}</div>
                      <Link to={`/product/${item.id === 2 ? 14 : 1}`} className="font-jost italic font-semibold text-lg sm:text-xl leading-tight hover:text-[#0B7A55]">{item.name}</Link>
                      <div className="font-inter font-light text-sm text-black/60 mt-1">{item.color}</div>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-2 sm:block sm:shrink-0 sm:text-right">
                      <div className="font-jost italic font-semibold text-lg sm:text-xl">{fmt(item.price * item.qty)}</div>
                      <div className="font-inter text-xs text-black/40 line-through">{fmt(item.mrp * item.qty)}</div>
                      <div className="font-inter text-xs text-[#0B7A55]">
                        {Math.round(((item.mrp - item.price) / item.mrp) * 100)}% off
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                      {/* Size */}
                      <select
                        value={item.size}
                        onChange={(e) => updateSize(item.id, e.target.value)}
                        className="font-inter text-sm border border-black/20 rounded-full px-3 py-1 bg-transparent outline-none focus:outline-none focus:border-[#0B7A55] cursor-pointer"
                      >
                        {SIZES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>

                      {/* Qty */}
                      <div className="flex items-center border border-black/20 rounded-full">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          disabled={item.qty === 1}
                          className="p-2 hover:text-[#0B7A55] disabled:opacity-30 disabled:hover:text-inherit outline-none focus:outline-none"
                          aria-label="Decrease quantity"
                        >
                          <LuMinus />
                        </button>
                        <span className="font-inter text-sm w-6 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          disabled={item.qty === 10}
                          className="p-2 hover:text-[#0B7A55] disabled:opacity-30 disabled:hover:text-inherit outline-none focus:outline-none"
                          aria-label="Increase quantity"
                        >
                          <LuPlus />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 sm:gap-5 font-inter text-sm">
                      <button
                        onClick={() => saveForLater(item.id)}
                        className="flex items-center gap-1 hover:text-[#0B7A55] transition-colors outline-none focus:outline-none"
                      >
                        <LuHeart /> Save for later
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="flex items-center gap-1 hover:text-red-600 transition-colors outline-none focus:outline-none"
                      >
                        <LuTrash2 /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: summary */}
          <aside className="lg:sticky lg:top-28 bg-white p-4 sm:p-6 flex flex-col gap-5">
            <h2 className="font-jost italic font-semibold uppercase text-2xl leading-none">order summary.</h2>

            {/* Promo */}
            <div>
              {promo ? (
                <div className="flex items-center justify-between bg-[#0B7A55]/10 text-[#0B7A55] px-4 py-2 rounded-full font-inter text-sm">
                  <span className="flex items-center gap-2"><LuTag /> {promo.code} applied</span>
                  <button onClick={removePromo} aria-label="Remove promo" className="outline-none focus:outline-none">
                    <LuX />
                  </button>
                </div>
              ) : (
                <div className="flex border border-black/20 rounded-full p-1">
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                    placeholder="Promo code"
                    className="flex-1 min-w-0 px-3 font-inter text-sm bg-transparent outline-none focus:outline-none uppercase placeholder:normal-case"
                  />
                  <button
                    onClick={applyPromo}
                    className="font-jost italic text-sm px-4 py-1 rounded-full bg-black text-white hover:bg-[#0B7A55] transition-colors"
                  >
                    Apply
                  </button>
                </div>
              )}
              {promoMsg && !promo && <p className="font-inter text-xs text-red-600 mt-2 pl-3">{promoMsg}</p>}
            </div>

            {/* Totals */}
            <div className="flex flex-col gap-2 font-inter text-sm">
              <div className="flex justify-between">
                <span className="text-black/60">MRP total</span>
                <span className="line-through text-black/40">{fmt(mrpTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Product discount</span>
                <span className="text-[#0B7A55]">− {fmt(mrpTotal - subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between">
                  <span className="text-black/60">Promo ({promo.code})</span>
                  <span className="text-[#0B7A55]">− {fmt(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-black/60">Shipping</span>
                <span className={shipping === 0 ? "text-[#0B7A55]" : ""}>{shipping === 0 ? "Free" : fmt(shipping)}</span>
              </div>
            </div>

            <div className="flex justify-between items-end border-t border-black pt-4">
              <div>
                <div className="font-jost italic font-semibold uppercase text-lg leading-none">total</div>
                <div className="font-inter text-xs text-black/50">Inclusive of all taxes</div>
              </div>
              <div className="font-jost italic font-semibold text-3xl leading-none">{fmt(total)}</div>
            </div>

            <div className="font-inter text-xs text-[#0B7A55] -mt-2">
              You save {fmt(mrpTotal - total + shipping)} on this order
            </div>

            <Link to="/checkout" className="font-jost italic flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#0B7A55] text-white hover:bg-black transition-colors w-full">
              Proceed to checkout <LuArrowRight />
            </Link>

            <div className="grid grid-cols-2 gap-3 font-inter text-xs text-black/60 pt-1">
              <span className="flex items-center gap-2"><LuShieldCheck className="shrink-0 text-[#0B7A55]" /> Secure payments</span>
              <span className="flex items-center gap-2"><LuRotateCcw className="shrink-0 text-[#0B7A55]" /> 30-day returns</span>
            </div>
          </aside>
        </div>
      )}

      {/* Saved for later */}
      {saved.length > 0 && (
        <section className="mt-16">
          <h2 className="font-jost italic font-semibold uppercase text-[2rem] sm:text-[2.5rem] leading-none mb-6">
            saved for later <span className="text-[#0B7A55]">({saved.length})</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {saved.map((item) => (
              <div key={item.id} className="min-w-0 bg-white p-3 sm:p-4 flex flex-col justify-between gap-3">
                <ImgSlot desc={item.desc} className="aspect-square w-full" />
                <div>
                  <h3 className="font-jost italic font-medium">{item.name}</h3>
                  <div className="font-inter text-sm text-black/60">{fmt(item.price)}</div>
                </div>
                <button
                  onClick={() => moveToCart(item.id)}
                  className="font-jost italic text-sm flex items-center justify-center gap-2 py-1.5 rounded-full border border-[#0B7A55] text-[#0B7A55] hover:bg-[#0B7A55] hover:text-white transition-colors"
                >
                  Move to cart
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* You may also like */}
      <section className="mt-20">
        <div className="mb-6">
          <div className="font-jost italic font-light uppercase tracking-wider text-base sm:text-[1.2rem] text-[#0B7A55]">complete the look</div>
          <h2 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none">you may also like.</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {suggestions.map((p) => (
            <Link to={`/product/${({"Court Classic Sneaker":1,"Suede Penny Loafer":5,"Handcrafted Kolhapuri":15,"Block Heel Sandal":7,"Chelsea Ankle Boot":12,"Embroidered Mojari":14,"Derby Formal Shoe":3}[p.name] || 1)}`} key={p.name} className="min-w-0 group cursor-pointer block">
              <div className="relative overflow-hidden bg-[#F2F2F2]">
                <ImgSlot
                  desc={p.desc}
                  className="aspect-[4/5] w-full !text-xs group-hover:scale-105 transition-transform duration-300 ease-out"
                />
                <span className="absolute bottom-0 left-0 w-full bg-[#0B7A55] text-white text-center font-jost italic py-2 translate-y-full group-hover:translate-y-0 [@media(hover:none)]:translate-y-0 transition-transform duration-200 ease-out">
                  View Product
                </span>
              </div>
              <div className="flex flex-wrap justify-between items-center gap-x-2 mt-3">
                <h3 className="font-jost italic font-medium">{p.name}</h3>
                <span className="font-inter text-sm">{fmt(p.price)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Cart;