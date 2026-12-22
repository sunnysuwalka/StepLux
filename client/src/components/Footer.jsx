import React from 'react'
import { Link } from "react-router-dom";
import WhiteLogo from "../assets/logo_white.png"

const Footer = () => {

    const ImgSlot = ({ image, className = "" }) => (
  <div
    className={`flex items-center justify-center text-center p-4 bg-center bg-cover bg-[#d6d6d6]  font-inter text-xs italic text-black/60 ${className}`}
    style={{backgroundImage: `url(${image})`}}
  >
    
  </div>
);

  return (
    <>
      <footer className="bg-black text-white px-6 pt-12 pb-6 sm:px-[8%] lg:px-[10%] lg:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 pb-10 border-b border-white/20 md:grid-cols-4 lg:grid-cols-5 lg:gap-10 lg:pb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" aria-label="Back to home" className="inline-block"><ImgSlot desc="Brand logo (white version) on transparent background." image={WhiteLogo} className="h-12 w-32 !bg-transparent !border-white/20 !text-white/50" /></Link>
            <p className="font-inter font-light text-sm text-white/60 mt-3">Footwear for every step, every occasion.</p>
          </div>
          {[
            { h: "Shop", l: ["New & Featured", "Men", "Women", "Kids", "Sale"] },
            { h: "By Type", l: ["Sneakers", "Formal Shoes", "Loafers", "Sandals", "Boots", "Heels"] },
            { h: "Discover", l: ["Ethnic Footwear", "Juttis & Mojaris", "Kolhapuris", "Comfort Footwear"] },
            { h: "Help", l: ["Shipping", "Returns", "Size Guide", "Contact"] },
          ].map((c) => (
            <div key={c.h} className="min-w-0">
              <h4 className="font-jost italic uppercase tracking-wider text-[#0B7A55] mb-3">{c.h}</h4>
              <ul className="flex flex-col gap-2 font-inter font-light text-sm text-white/70">
                {c.l.map((x) => {
                  const routes = { "New & Featured": "/newandfeatured", Men: "/man", Women: "/women", Kids: "/kids", Sale: "/sale", Shipping: "/shipping", Returns: "/returns", "Size Guide": "/size-guide", Contact: "/contact" };
                  const path = routes[x] || `/${x.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
                  return (
                    <li key={x} className="hover:text-white cursor-pointer transition-colors">
                      <Link to={path}>{x}</Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-6 font-inter text-xs text-white/50">
          <span>© 2026 All rights reserved.</span>
          <span className="flex gap-3"><Link to="/privacy" className="hover:text-white">Privacy</Link><Link to="/terms" className="hover:text-white">Terms</Link></span>
        </div>
      </footer>
    </>
  )
}

export default Footer