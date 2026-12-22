import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowLeft,
  LuArrowRight,
  LuHeart,
  LuShoppingBag,
  LuTrash2,
  LuCheck,
  LuTrendingDown,
} from "react-icons/lu";

const SIZES = ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];
const SORTS = [
  { key: "recent", label: "Recently added" },
  { key: "low", label: "Price: low to high" },
  { key: "high", label: "Price: high to low" },
];

const ImgSlot = ({ desc, className = "" }) => (
  <div
    className={`flex items-center justify-center text-center p-3 overflow-hidden bg-[#d6d6d6] border border-dashed border-black/30 font-inter text-xs italic text-black/60 ${className}`}
  >
    {desc}
  </div>
);

const initialWishlist = [
  {
    id: 1,
    name: "Court Classic Sneaker",
    cat: "Sneakers",
    color: "White / Green",
    price: 3499,
    prevPrice: 3999,
    stock: 12,
    addedOn: 6,
    unavailable: ["UK 5"],
    desc: "Product image: transparent-background PNG of a clean white leather low-top sneaker with a green heel tab, 3/4 side angle, soft grounded shadow, filling the card image area.",
  },
  {
    id: 2,
    name: "Block Heel Sandal",
    cat: "Heels",
    color: "Nude",
    price: 2499,
    prevPrice: null,
    stock: 3,
    addedOn: 5,
    unavailable: ["UK 9", "UK 10"],
    desc: "Product image: transparent PNG of a nude block-heel sandal with an ankle strap, side profile showing heel height, soft shadow.",
  },
  {
    id: 3,
    name: "Chelsea Ankle Boot",
    cat: "Boots",
    color: "Dark Brown",
    price: 4299,
    prevPrice: null,
    stock: 0,
    addedOn: 4,
    unavailable: SIZES,
    desc: "Product image: transparent PNG of a dark brown leather Chelsea boot with an elastic side panel, side profile, soft shadow.",
  },
  {
    id: 4,
    name: "Handcrafted Kolhapuri",
    cat: "Ethnic",
    color: "Tan",
    price: 1799,
    prevPrice: 1999,
    stock: 20,
    addedOn: 3,
    unavailable: [],
    desc: "Product image: transparent PNG of a tan hand-stitched Kolhapuri chappal, 3/4 top angle showing braided straps and leather texture, soft shadow.",
  },
  {
    id: 5,
    name: "Suede Penny Loafer",
    cat: "Loafers",
    color: "Tan Suede",
    price: 2999,
    prevPrice: null,
    stock: 8,
    addedOn: 2,
    unavailable: ["UK 6"],
    desc: "Product image: transparent PNG of a tan suede penny loafer, side profile with a slight tilt, stitching detail visible, soft shadow below the sole.",
  },
  {
    id: 6,
    name: "Everyday Comfort Slipper",
    cat: "Slippers",
    color: "Grey",
    price: 899,
    prevPrice: null,
    stock: 40,
    addedOn: 1,
    unavailable: [],
    desc: "Product image: transparent PNG of a grey cushioned slip-on slipper, 3/4 angle showing the thick footbed, soft shadow.",
  },
];

const recentlyViewed = [
  { name: "Derby Formal Shoe", price: 3999, desc: "Product image: transparent PNG of a black leather derby shoe, 3/4 front angle with a subtle toe-cap shine, soft shadow." },
  { name: "Embroidered Mojari", price: 1999, desc: "Product image: transparent PNG of a pair of maroon mojaris with gold thread embroidery, one shoe angled front-left, the other side-on, soft shadow." },
  { name: "Court Classic Sneaker", price: 3499, desc: "Product image: transparent PNG of a white leather low-top sneaker with a green heel tab, 3/4 side angle, soft shadow." },
  { name: "Suede Penny Loafer", price: 2999, desc: "Product image: transparent PNG of a tan suede penny loafer, side profile with a slight tilt, soft shadow." },
];

const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

const Wishlist = () => {
  const [items, setItems] = useState(initialWishlist);
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("recent");
  const [sizes, setSizes] = useState({}); // { [id]: "UK 8" }
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const categories = useMemo(() => ["All", ...new Set(items.map((i) => i.cat))], [items]);

  // if the active category empties out (after removing), fall back to All
  useEffect(() => {
    if (!categories.includes(filter)) setFilter("All");
  }, [categories, filter]);

  const visible = useMemo(() => {
    let list = filter === "All" ? items : items.filter((i) => i.cat === filter);
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    else list = [...list].sort((a, b) => a.addedOn - b.addedOn); // smaller = more recent
    return list;
  }, [items, filter, sort]);

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const pickSize = (id, size) =>
    setSizes((prev) => ({ ...prev, [id]: prev[id] === size ? null : size }));

  const moveToCart = (item) => {
    const size = sizes[item.id];
    if (!size) return;
    // TODO: dispatch to your cart store here
    removeItem(item.id);
    setToast(`${item.name} (${size}) moved to cart`);
  };

  const moveAllToCart = () => {
    const ready = visible.filter((i) => i.stock > 0 && sizes[i.id]);
    if (ready.length === 0) {
      setToast("Pick a size on the items you want to move");
      return;
    }
    // TODO: dispatch all to cart store here
    setItems((prev) => prev.filter((i) => !ready.some((r) => r.id === i.id)));
    setToast(`${ready.length} ${ready.length === 1 ? "item" : "items"} moved to cart`);
  };

  const readyCount = visible.filter((i) => i.stock > 0 && sizes[i.id]).length;

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-[#E5E5E5] to-[#C4C4C4] pt-20 pb-20 px-4 sm:px-[5%] lg:pt-28 lg:px-[8%]">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
        <div>
          <div className="font-jost italic font-light uppercase tracking-wider text-base sm:text-[1.2rem] text-[#0B7A55]">
            {items.length} saved {items.length === 1 ? "pair" : "pairs"}
          </div>
          <h1 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none">your wishlist.</h1>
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
            desc="Empty-wishlist illustration: a minimal line drawing of a heart with a small sneaker nestled inside it, black outline with one green accent stroke, on a transparent background."
            className="h-48 w-48 !bg-transparent"
          />
          <h2 className="font-jost italic font-semibold uppercase text-[2rem] sm:text-[2.5rem] leading-none">no favourites yet.</h2>
          <p className="font-inter font-light text-black/70 max-w-sm">
            Tap the heart on any pair you love and it will wait for you here.
          </p>
          <Link
            to="/"
            className="font-jost italic flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B7A55] text-white hover:bg-black transition-colors"
          >
            Discover shoes <LuArrowRight />
          </Link>
        </div>
      ) : (
        <>
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4 sm:gap-6 mb-8 flex-wrap">
            <div className="flex gap-2 flex-wrap">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`font-jost italic text-sm px-4 py-1 rounded-full border transition-colors outline-none focus:outline-none ${
                    filter === c
                      ? "bg-[#0B7A55] border-[#0B7A55] text-white"
                      : "border-black/30 hover:border-[#0B7A55] hover:text-[#0B7A55]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-3 sm:w-auto sm:gap-4">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="font-inter text-sm border border-black/20 rounded-full px-3 py-1.5 bg-transparent outline-none focus:outline-none focus:border-[#0B7A55] cursor-pointer"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>{s.label}</option>
                ))}
              </select>
              <button
                onClick={moveAllToCart}
                className={`font-jost italic text-sm flex items-center gap-2 px-4 py-1.5 rounded-full transition-colors outline-none focus:outline-none ${
                  readyCount > 0
                    ? "bg-black text-white hover:bg-[#0B7A55]"
                    : "bg-black/10 text-black/40"
                }`}
              >
                <LuShoppingBag /> Move all to cart{readyCount > 0 && ` (${readyCount})`}
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10">
            {visible.map((item) => {
              const soldOut = item.stock === 0;
              const selected = sizes[item.id];
              const dropped = item.prevPrice && item.prevPrice > item.price;

              return (
                <div key={item.id} className="group flex min-w-0 flex-col">
                  <div className="relative overflow-hidden bg-[#F2F2F2]">
                    <Link to={`/product/${item.id === 1 ? 1 : item.id === 2 ? 7 : item.id === 3 ? 12 : item.id === 4 ? 15 : item.id === 5 ? 5 : 1}`} aria-label={`View ${item.name}`}>
                      <ImgSlot
                        desc={item.desc}
                        className={`aspect-[4/5] w-full group-hover:scale-105 transition-transform duration-300 ease-out ${
                          soldOut ? "opacity-50" : ""
                        }`}
                      />
                    </Link>

                    {/* Badges */}
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1.5 items-start">
                      {soldOut && (
                        <span className="bg-black text-white font-jost italic text-xs px-3 py-1 rounded-full">Sold out</span>
                      )}
                      {!soldOut && item.stock <= 5 && (
                        <span className="bg-white text-[#0B7A55] font-jost italic text-xs px-3 py-1 rounded-full">
                          Only {item.stock} left
                        </span>
                      )}
                      {dropped && !soldOut && (
                        <span className="flex items-center gap-1 bg-[#0B7A55] text-white font-jost italic text-xs px-3 py-1 rounded-full">
                          <LuTrendingDown /> Price drop
                        </span>
                      )}
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove from wishlist"
                      className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white p-2 rounded-full hover:text-red-600 transition-colors outline-none focus:outline-none"
                    >
                      <LuTrash2 />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-col gap-2 flex-1">
                    <div>
                      <div className="font-inter text-xs uppercase tracking-wider text-[#0B7A55]">{item.cat}</div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start sm:gap-2">
                        <Link to={`/product/${item.id === 1 ? 1 : item.id === 2 ? 7 : item.id === 3 ? 12 : item.id === 4 ? 15 : item.id === 5 ? 5 : 1}`} className="font-jost italic font-medium leading-tight hover:text-[#0B7A55]">{item.name}</Link>
                        <div className="flex items-baseline gap-2 sm:block sm:text-right sm:shrink-0">
                          <div className="font-inter text-sm">{fmt(item.price)}</div>
                          {dropped && (
                            <div className="font-inter text-xs text-black/40 line-through">{fmt(item.prevPrice)}</div>
                          )}
                        </div>
                      </div>
                      <div className="font-inter font-light text-xs text-black/60">{item.color}</div>
                    </div>

                    {/* Size picker */}
                    {!soldOut && (
                      <div className="flex flex-wrap gap-1.5">
                        {SIZES.map((s) => {
                          const out = item.unavailable.includes(s);
                          const on = selected === s;
                          return (
                            <button
                              key={s}
                              disabled={out}
                              onClick={() => pickSize(item.id, s)}
                              className={`font-inter text-[11px] px-2 py-1 rounded-full border transition-colors outline-none focus:outline-none ${
                                on
                                  ? "bg-[#0B7A55] border-[#0B7A55] text-white"
                                  : out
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

                    {/* CTA */}
                    <button
                      onClick={() => moveToCart(item)}
                      disabled={soldOut || !selected}
                      className={`mt-auto font-jost italic text-sm flex items-center justify-center gap-2 py-2 rounded-full border transition-colors outline-none focus:outline-none ${
                        soldOut
                          ? "border-black/10 text-black/30 cursor-not-allowed"
                          : selected
                          ? "bg-[#0B7A55] border-[#0B7A55] text-white hover:bg-black hover:border-black"
                          : "border-black/20 text-black/40 cursor-not-allowed"
                      }`}
                    >
                      {soldOut ? "Notify me when back" : selected ? "Move to cart" : "Select a size"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {visible.length === 0 && (
            <p className="font-inter font-light text-black/60 text-center py-16">Nothing in this category.</p>
          )}
        </>
      )}

      {/* Recently viewed */}
      <section className="mt-24">
        <div className="mb-6">
          <div className="font-jost italic font-light uppercase tracking-wider text-base sm:text-[1.2rem] text-[#0B7A55]">pick up where you left off</div>
          <h2 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none">recently viewed.</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {recentlyViewed.map((p) => (
            <Link to={`/product/${({"Court Classic Sneaker":1,"Suede Penny Loafer":5,"Handcrafted Kolhapuri":15,"Block Heel Sandal":7,"Chelsea Ankle Boot":12,"Embroidered Mojari":14,"Derby Formal Shoe":3}[p.name] || 1)}`} key={p.name} className="group min-w-0 cursor-pointer block">
              <div className="relative overflow-hidden bg-[#F2F2F2]">
                <ImgSlot
                  desc={p.desc}
                  className="aspect-[4/5] w-full group-hover:scale-105 transition-transform duration-300 ease-out"
                />
                <button
                  aria-label="Add to wishlist"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); setToast(`${p.name} saved to wishlist`); }}
                  className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white p-2 rounded-full hover:text-[#0B7A55] transition-colors outline-none focus:outline-none"
                >
                  <LuHeart />
                </button>
              </div>
              <div className="flex flex-wrap justify-between items-center gap-x-2 mt-3">
                <h3 className="font-jost italic font-medium">{p.name}</h3>
                <span className="font-inter text-sm">{fmt(p.price)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Toast */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100%-2rem)] flex items-center gap-2 bg-black text-white font-inter text-sm px-5 py-3 rounded-full transition-all duration-300 ease-out ${
          toast ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-4 invisible"
        }`}
      >
        <LuCheck className="shrink-0 text-[#0B7A55]" /> {toast}
      </div>
    </main>
  );
};

export default Wishlist;