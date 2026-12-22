import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

import { BsSearch } from "react-icons/bs";
import {
  BiChevronDown,
  BiHeart,
  BiMenu,
  BiShoppingBag,
  BiUser,
  BiX,
} from "react-icons/bi";

import { EdgeGlass } from "react-glassy";
import "react-glassy/styles.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ left: 0, top: 0 });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const moreRef = useRef(null);
  const wrapperRef = useRef(null);

  const openMenu = () => {
    if (moreRef.current && wrapperRef.current) {
      const more = moreRef.current.getBoundingClientRect();
      const wrap = wrapperRef.current.getBoundingClientRect();
      setMenuPos({
        // center of the More button, relative to the wrapper
        left: more.left - wrap.left + more.width / 2,
        // bottom of the More button, relative to the wrapper
        top: more.bottom - wrap.top,
      });
    }
    setMenuOpen(true);
  };
  const closeMenu = () => setMenuOpen(false);
  const closeMobile = () => setMobileOpen(false);

  const NavItems = [
    { lable: "New & Featured", path: "/newandfeatured" },
    { lable: "Man", path: "/man" },
    { lable: "Women", path: "/women" },
    { lable: "Kids", path: "/kids" },
    { lable: "Sale", path: "/sale" },
  ];

  const moreMenu = [
    {
      title: "SHOP BY TYPE",
      items: ["Sneakers", "Formal Shoes", "Loafers", "Sandals", "Slippers", "Boots", "Flats", "Heels"],
    },
    {
      title: "SHOP BY OCCASION",
      items: ["Casual Wear", "Office Wear", "Party Wear", "Wedding Wear", "Sports & Fitness", "Travel & Outdoor", "Everyday Wear"],
    },
    {
      title: "COLLECTIONS",
      items: ["New Arrivals", "Best Sellers", "Trending Now", "Premium Collection", "Exclusive Collection", "Limited Edition"],
    },
    {
      title: "DISCOVER",
      items: ["Ethnic Footwear", "Juttis & Mojaris", "Kolhapuris", "Comfort Footwear", "Budget Friendly", "Sale & Offers"],
    },
  ];

  // Same search pill, used in the header (md and up) and in the mobile menu
  const submitSearch = (e) => {
    e.preventDefault();
    navigate(search.trim() ? `/shop?search=${encodeURIComponent(search.trim())}` : "/shop");
    setMobileOpen(false);
  };
  const searchBox = (className) => (
    <form onSubmit={submitSearch} className={`h-auto items-center justify-center rounded-full border-[1px] border-gray-200 bg-gray-100 px-3 py-1 ${className}`}>
      <button type="submit" aria-label="Search"><BsSearch className="shrink-0" /></button>
      <input
        type="search" value={search} onChange={(e) => setSearch(e.target.value)}
        placeholder="search the store"
        className="w-full min-w-0 appearance-none bg-transparent px-2 pb-1 outline-none focus:outline-none xl:w-auto"
      />
    </form>
  );

  // Rendered into <body> so a transformed or animated parent cannot scroll it away
  return createPortal(
    <div ref={wrapperRef} className="fixed left-0 top-0 z-50 w-full">
      <EdgeGlass
        radius={0}
        strength={28}
        chromaticAberration={0.35}
        inset={12}
        innerBlur={4}
        outerBlur={1.5}
        blur={1.5}
        brightness={1}
        saturate={1}
        className="w-full !rounded-none !bg-transparent !shadow-none"
        style={{ borderRadius: 0, background: "transparent" }}
      >
        <nav className="relative flex h-auto w-full justify-between gap-3 bg-transparent px-3 py-1 border-b border-[#0B7A55] xl:gap-8 xl:py-0">
          <Link to="/" onClick={closeMobile} aria-label="Go to homepage" className="flex shrink-0 items-center">
            <img src={logo} className="h-12" alt="" />
          </Link>

          {/* Desktop links */}
          <div className="hidden w-full xl:block">
            <ul className="flex items-center justify-end px-4 pt-3 font-inter text-[1.1rem]">
              {NavItems.map((item, key) => (
                <Link
                  to={item.path}
                  className="relative mx-6 w-fit cursor-pointer pb-2 font-light after:absolute after:bottom-0 after:left-0 after:h-1 after:w-0 after:bg-[#0B7A55] after:transition-all after:content-[''] hover:font-semibold hover:after:w-full blend-difference"
                  key={key}
                >
                  {item.lable}
                </Link>
              ))}

              <div
                ref={moreRef}
                onMouseEnter={openMenu}
                onMouseLeave={closeMenu}
                className={`relative mx-6 flex w-fit cursor-pointer items-center justify-center pb-2 font-light after:absolute after:bottom-0 after:left-0 after:h-1 after:bg-[#0B7A55] after:transition-all after:content-[''] ${
                  menuOpen ? "after:w-full" : "after:w-0"
                }`}
              >
                More <BiChevronDown />
              </div>
            </ul>
          </div>

          <div className="flex shrink-0 items-center justify-center gap-4 xl:gap-8">
            {searchBox("hidden md:flex")}
            <div className="flex items-center justify-center gap-4">
              <Link to={"/profile"} ><BiUser size={22} className="font-extralight" /></Link>
              <Link to={"/wishlist"}><BiHeart size={22} className="font-extralight" /></Link>
              <Link to={"/cart"}><div className="relative">
                <BiShoppingBag size={22} className="font-extralight" />
                <span className="absolute -right-1/2 -top-1/2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#0B7A55] px-1 font-inter text-[0.6rem] text-white">
                  2
                </span>
              </div>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="xl:hidden"
              >
                {mobileOpen ? <BiX size={26} /> : <BiMenu size={26} />}
              </button>
            </div>
          </div>
        </nav>
      </EdgeGlass>

      {/* Mobile and tablet menu */}
      {mobileOpen && (
        <div className="absolute left-0 top-full max-h-[calc(100dvh-4rem)] w-full overflow-y-auto overscroll-contain border-b border-b-gray-300 bg-gradient-to-b from-white to-[#E5E5E5] px-5 py-4 xl:hidden">
          {searchBox("flex md:hidden mb-3")}

          <ul className="font-inter text-[1.1rem]">
            {NavItems.map((item, key) => (
              <li key={key}>
                <Link
                  to={item.path}
                  onClick={closeMobile}
                  className="block py-2 font-light hover:font-semibold hover:text-[#0B7A55]"
                >
                  {item.lable}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => setMobileMoreOpen(!mobileMoreOpen)}
                aria-expanded={mobileMoreOpen}
                className="flex w-full items-center justify-between py-2 font-light"
              >
                More
                <BiChevronDown className={`transition-transform ${mobileMoreOpen ? "rotate-180" : ""}`} />
              </button>
            </li>
          </ul>

          {mobileMoreOpen && (
            <div className="grid grid-cols-2 gap-5 pt-2 sm:grid-cols-4">
              {moreMenu.map((catg, key) => (
                <div key={key}>
                  <h3 className="font-jost font-semibold">{catg.title}</h3>
                  <ul className="mt-2">
                    {catg.items.map((item, key) => (
                      <li key={key} className="py-0.5">
                        <Link
                          to={`/${item.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}
                          onClick={closeMobile}
                          className="font-inter text-black transition-all duration-100 ease-in hover:font-semibold hover:text-[#0B7A55]"
                        >
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* More menu lives OUTSIDE EdgeGlass so nothing can clip it */}
      <div
        onMouseEnter={openMenu}
        onMouseLeave={closeMenu}
        style={{ left: menuPos.left, top: menuPos.top }}
        className={`absolute z-10 hidden w-[50vw] -translate-x-1/2 justify-center gap-10 border border-b-gray-300 bg-gradient-to-b from-white to-[#E5E5E5] py-5 transition-[opacity,transform,visibility] duration-200 ease-in xl:flex ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-[10px] opacity-0"
        }`}
      >
        {moreMenu.map((catg, key) => (
          <div key={key}>
            <h3 className="font-jost font-semibold">{catg.title}</h3>
            <ul className="mt-2">
              {catg.items.map((item, key) => (
                <li key={key}>
                  <Link
                    to={`/${item.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}
                    onClick={closeMenu}
                    className="font-inter text-black transition-all duration-100 ease-in hover:font-semibold hover:text-[#0B7A55]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>,
    document.body
  );
};

export default Navbar;