import React from 'react'
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { LuTruck, LuRotateCcw, LuShieldCheck, LuStar, LuHeart } from "react-icons/lu";



import HeroSneaker from "../assets/Hero/Sneaker.png";
import HeroLoafer from "../assets/Hero/Loafer.webp"
import HeroHeels from "../assets/Hero/Heels.png"
import HeroChelsea from "../assets/Hero/Chelsea.png"
import HeroSlipper from "../assets/Hero/Slipper.png"



import CycleRidingShoeShot from "../assets/Posters/Cycle_Riding Shoe Shot.jpg"
import SkateShotShoe from "../assets/Posters/Skate Shot Shoe.jpg"
import SkyHighDrewknotRoadTrip from "../assets/Posters/Sky-High Drewknot Road Trip.png"


import Sneakers from "../assets/By Type/Sneakers.png"
import Formal_shoes from "../assets/By Type/Formal Shoes.png"
import Loafers from "../assets/By Type/Loafers.png"
import Sandals from "../assets/By Type/Sandals.png"
import Slippers from "../assets/By Type/Slippers.png"
import Boots from "../assets/By Type/Boots.png"
import Flats from "../assets/By Type/Flats.png"
import Heels from "../assets/By Type/Heels.png"

import Court_Classic_Sneaker from "../assets/Best Sellers/Court Classic Sneaker.png"
import Suede_Penny_Loafer from "../assets/Best Sellers/Suede Penny Loafer.png"
import Handcrafted_Kolhapuri from "../assets/Best Sellers/Handcrafted Kolhapuri.png"
import Block_Heel_Sandal from "../assets/Best Sellers/Block Heel Sandal.png"
import Everyday_Comfort_Slipper from "../assets/Best Sellers/Everyday Comfort Slipper.png"
import Chelsea_Ankle_Boot from "../assets/Best Sellers/Chelsea Ankle Boot.png"
import Embroidered_Mojari from "../assets/Best Sellers/Embroidered Mojari.png"
import Derby_Formal_Shoe from "../assets/Best Sellers/Derby Formal Shoe.png"

import Men from "../assets/By Audiences/Men.png"
import Women from "../assets/By Audiences/Women.png"
import Kids from "../assets/By Audiences/Kids.jpg"

import Casual_Wear from "../assets/By Occasion/Casual Wear.png"
import Office_Wear from "../assets/By Occasion/Office Wear.png"
import Party_Wear from "../assets/By Occasion/Party Wear.png"
import Wedding_Wear from "../assets/By Occasion/Wedding Wear.png"
import Sports_and_Fitness from "../assets/By Occasion/Sports & Fitness.png"
import Travel_and_Outdoor from "../assets/By Occasion/Travel & Outdoor.png"
import Everyday_Wear from "../assets/By Occasion/Everyday Wear.jpg"

import Ethnic from "../assets/Posters/Ethnic.png"
import Sale from "../assets/Posters/Sale.png"

const ImgSlot = ({ image, className = "" }) => (
  <div
    className={`flex items-center justify-center text-center p-4 bg-center bg-cover bg-[#d6d6d6]  font-inter text-xs italic text-black/60 ${className}`}
    style={{backgroundImage: `url("${image}")`}}
  >
    
  </div>
);

const Home = () => {
  const navigate = useNavigate();
  const [actionMessage, setActionMessage] = useState("");
  const productIds = { "Court Classic Sneaker": 1, "Suede Penny Loafer": 5, "Handcrafted Kolhapuri": 15, "Block Heel Sandal": 7, "Everyday Comfort Slipper": 1, "Chelsea Ankle Boot": 12, "Embroidered Mojari": 14, "Derby Formal Shoe": 3 };
  const shopHero = () => navigate(`/${active.name.toLowerCase().includes("heel") ? "heels" : active.name.toLowerCase().includes("boot") ? "boots" : active.name.toLowerCase().includes("loafer") ? "loafers" : active.name.toLowerCase().includes("slipper") ? "slippers" : "sneakers"}`);

      const Herofootwear = [
  {
    name: "Nike Air Force 1",
    tagline: "timeless icon.",
    description:
      "The Nike Air Force 1 is an iconic sneaker known for its timeless design, comfort, and versatility. With its classic silhouette, durable construction, and signature Nike style, it effortlessly combines streetwear fashion with everyday comfort. A true must-have for every sneaker lover!",
    cta: "Shop the Air Force 1",
    image: HeroSneaker
  },
  {
    name: "Classic Loafers",
    tagline: "effortless elegance.",
    description:
      "Loafers are the perfect blend of timeless sophistication, comfort, and versatility. With their sleek design, refined detailing, and easy slip-on style, they effortlessly elevate both formal and casual outfits. A perfect choice for those who appreciate understated luxury and everyday elegance!",
    cta: "Shop the Loafers",
    image: HeroLoafer
  },
  {
    name: "Chelsea Boots",
    tagline: "bold by nature.",
    description:
      "Chelsea boots are a timeless footwear essential known for their sleek silhouette, versatile styling, and effortless appeal. Featuring a classic ankle-length design, elastic side panels, and durable construction, they bring the perfect balance of sophistication and rugged charm. A must-have for every modern wardrobe!",
    cta: "Shop the Chelsea Boots",
    image: HeroChelsea
  },
  {
    name: "Women's Heels",
    tagline: "confidence in every step.",
    description:
      "Women's heels are designed to make every moment more stylish. With elegant silhouettes, beautiful detailing, and flattering designs, they add the perfect touch of sophistication to any outfit. Whether it's a special occasion or an everyday statement, step out with confidence and timeless glamour!",
    cta: "Shop the Heels",
    image: HeroHeels
  },
  {
    name: "Everyday Slippers",
    tagline: "comfort made effortless.",
    description:
      "Slippers are the ultimate combination of relaxation, comfort, and everyday convenience. Designed with soft materials, lightweight construction, and easy slip-on styling, they keep your feet comfortable while adding a touch of effortless style. Your perfect companion for laid-back days and everyday wear!",
    cta: "Shop the Slippers",
    image: HeroSlipper
  }
];

const AUTO_DELAY = 5000; // ms between slides

const [activeIndex, setActiveIndex] = useState(0);

const imageRef = useRef(null);
const imgRefs = useRef([]);
const textRef = useRef(null);
const progressRef = useRef(null);
const isAnimating = useRef(false);

const active = Herofootwear[activeIndex];
const total = Herofootwear.length;

// animate current slide out, then swap content
const goTo = useCallback(
  async (target) => {
    if (isAnimating.current || target === activeIndex) return;
    isAnimating.current = true;

    // wait until the next image is downloaded and decoded
    await imgRefs.current[target]?.decode().catch(() => {});
    if (!textRef.current) return; // user left the page while waiting

    const textEls = gsap.utils.toArray("[data-hero]", textRef.current);

    gsap.to(imageRef.current, {
      x: 80,
      opacity: 0,
      scale: 0.9,
      rotate: 8,
      duration: 0.4,
      ease: "power2.in",
    });

    gsap.to(textEls, {
      y: -30,
      opacity: 0,
      duration: 0.3,
      stagger: 0.05,
      ease: "power2.in",
      onComplete: () => setActiveIndex(target),
    });
  },
  [activeIndex]
);

const next = useCallback(() => goTo((activeIndex + 1) % total), [goTo, activeIndex, total]);
const prev = useCallback(() => goTo((activeIndex - 1 + total) % total), [goTo, activeIndex, total]);

// animate new slide in whenever activeIndex changes
useLayoutEffect(() => {
  const textEls = gsap.utils.toArray("[data-hero]", textRef.current);

  const tl = gsap.timeline({
    onComplete: () => {
      isAnimating.current = false;
    },
  });

  tl.fromTo(
    imageRef.current,
    { x: -80, opacity: 0, scale: 0.9, rotate: -8 },
    { x: 0, opacity: 1, scale: 1, rotate: 0, duration: 0.7, ease: "power3.out" },
    0
  ).fromTo(
    textEls,
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
    0.1
  );

  gsap.fromTo(
    progressRef.current,
    { scaleX: 0 },
    { scaleX: 1, duration: AUTO_DELAY / 1000, ease: "none" }
  );

  return () => {
    tl.kill();
    gsap.killTweensOf(progressRef.current);
  };
}, [activeIndex]);

// auto-advance
useEffect(() => {
  const timer = setTimeout(next, AUTO_DELAY);
  return () => clearTimeout(timer);
}, [next]);



const types = [
  { name: "Sneakers", desc: "Category image: a pair of white and green low-top sneakers, one shoe angled side-on and the other tilted to show the sole, on a light grey seamless studio backdrop, soft shadow, centered.", image: Sneakers },
  { name: "Formal Shoes", desc: "Category image: polished black leather oxford shoes, 3/4 front angle with a glossy toe cap highlight, laces neatly tied, on a light grey backdrop with soft shadow.", image: Formal_shoes },
  { name: "Loafers", desc: "Category image: a pair of tan suede penny loafers, side profile of one shoe and the heel view of the other, on a light grey backdrop, soft natural shadow.", image: Loafers, },
  { name: "Sandals", desc: "Category image: brown leather strappy sandals with a cushioned footbed, shot from a high 3/4 angle showing the buckle detail, on a light grey backdrop.", image: Sandals, },
  { name: "Slippers", desc: "Category image: soft cream cushioned slip-on slippers with a thick textured sole, one shoe angled to show the sole pattern, on a light grey backdrop.", image: Slippers, },
  { name: "Boots", desc: "Category image: rugged dark brown leather ankle boots with contrast stitching and a lug sole, side profile with a slight tilt, on a light grey backdrop.", image: Boots, },
  { name: "Flats", desc: "Category image: a pair of blush-pink leather ballet flats with a small bow, 3/4 angle, on a light grey backdrop with soft shadow.", image: Flats, },
  { name: "Heels", desc: "Category image: black patent stiletto heels with an ankle strap, side profile showing the heel height, on a light grey backdrop, elegant soft shadow.", image: Heels, },
];

const products = [
  { name: "Court Classic Sneaker", cat: "Sneakers", tag: "Bestseller", price: "₹3,499", desc: "Product image: transparent-background PNG of a clean white leather low-top sneaker with green heel tab, 3/4 side angle, soft grounded shadow, filling the card image area.", image: Court_Classic_Sneaker },
  { name: "Suede Penny Loafer", cat: "Loafers", tag: "New", price: "₹2,999", desc: "Product image: transparent PNG of a tan suede penny loafer, side profile with a slight tilt, stitching detail visible, soft shadow below the sole.", image: Suede_Penny_Loafer },
  { name: "Handcrafted Kolhapuri", cat: "Ethnic", tag: "Trending", price: "₹1,799", desc: "Product image: transparent PNG of a tan hand-stitched Kolhapuri chappal, top-down 3/4 angle showing braided straps and leather texture, soft shadow.", image: Handcrafted_Kolhapuri },
  { name: "Block Heel Sandal", cat: "Heels", tag: "Limited", price: "₹2,499", desc: "Product image: transparent PNG of a nude block-heel sandal with ankle strap, side profile showing heel height, soft shadow.", image: Block_Heel_Sandal },
  { name: "Everyday Comfort Slipper", cat: "Slippers", tag: "Bestseller", price: "₹899", desc: "Product image: transparent PNG of a grey cushioned slip-on slipper, 3/4 angle showing the thick footbed, soft shadow.", image: Everyday_Comfort_Slipper },
  { name: "Chelsea Ankle Boot", cat: "Boots", tag: "New", price: "₹4,299", desc: "Product image: transparent PNG of a dark brown leather Chelsea boot with elastic side panel, side profile, soft shadow.", image: Chelsea_Ankle_Boot },
  { name: "Embroidered Mojari", cat: "Ethnic", tag: "Premium", price: "₹1,999", desc: "Product image: transparent PNG of a pair of maroon mojaris with gold thread embroidery, one shoe angled front-left and the other side-on, soft shadow.", image: Embroidered_Mojari },
  { name: "Derby Formal Shoe", cat: "Formal", tag: "Bestseller", price: "₹3,999", desc: "Product image: transparent PNG of a black leather derby shoe, 3/4 front angle with a subtle toe-cap shine, soft shadow.", image: Derby_Formal_Shoe },
];

const audiences = [
  { name: "Men", desc: "Tall editorial photo: a man in a navy blazer and white tee walking across a sunlit city crosswalk, tan leather loafers sharply in focus, shot from hip height looking slightly up, warm morning light. Portrait crop filling the panel.", image: Men },
  { name: "Women", desc: "Tall editorial photo: a woman in a flowing cream dress seated on a stone step, one leg crossed to show nude block-heel sandals, soft golden-hour light, shallow depth of field. Portrait crop filling the panel.", image: Women },
  { name: "Kids", desc: "Tall editorial photo: two children mid-jump on a grassy playground, wearing bright white-and-green sneakers, playful candid energy, bright daylight, shot from a low angle. Portrait crop filling the panel.", image: Kids },
];

const occasions = [
  { name: "Casual Wear", desc: "Occasion image: feet in white sneakers and rolled jeans on a café patio floor, top-down view, soft daylight." , image: Casual_Wear},
  { name: "Office Wear", desc: "Occasion image: black leather derbies under tailored grey trousers beside a desk leg, low angle, clean office floor.", image: Office_Wear},
  { name: "Party Wear", desc: "Occasion image: metallic gold heels on a dark glossy dance floor with blurred warm lights behind, low angle.", image: Party_Wear },
  { name: "Wedding Wear", desc: "Occasion image: embroidered mojaris beside marigold petals on a decorated mandap floor, top-down, warm tones." , image: Wedding_Wear},
  { name: "Sports & Fitness", desc: "Occasion image: running shoes mid-stride on a stadium track, motion blur on the track, sharp focus on the shoe, low angle.", image: Sports_and_Fitness },
  { name: "Travel & Outdoor", desc: "Occasion image: rugged boots on a rocky mountain trail with a hazy valley behind, low angle, soft morning light.", image: Travel_and_Outdoor },
  { name: "Everyday Wear", desc: "Occasion image: comfortable slip-ons on a doorstep mat beside a potted plant, top-down, natural light.", image: Everyday_Wear },
];

const features = [
  { icon: <LuTruck />, title: "Free Shipping", text: "Free delivery on every order above ₹1,999, across India." },
  { icon: <LuRotateCcw />, title: "30-Day Returns", text: "Not the right fit? Send them back, no questions asked." },
  { icon: <LuShieldCheck />, title: "Quality Assured", text: "Every pair is checked for stitching, sole and finish before dispatch." },
];

const reviews = [
  { name: "Aarav M.", text: "Ordered formal shoes for work and sandals for my sister. Both fit perfectly." },
  { name: "Simran K.", text: "The mojaris were stunning at my cousin's wedding. Everyone asked where I got them." },
  { name: "Rohit S.", text: "Got my kids' school shoes here. Sturdy, comfy and the exchange was painless." },
];

  return (
    <>
        {/* Hero */}
        <main className="relative min-h-[80vh] lg:h-screen bg-gradient-to-b from-white via-[#E5E5E5] to-[#C4C4C4] ">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="h-[50vh] sm:h-[55vh] lg:h-screen flex items-center justify-center pt-16 lg:pt-4">
            <div ref={imageRef} className="relative w-full h-[90%] lg:h-[80%]">
              {Herofootwear.map((item, i) => (
                <img
                  key={item.name}
                  ref={(el) => { imgRefs.current[i] = el; }}
                  src={item.image}
                  alt={item.name}
                  aria-hidden={i !== activeIndex}
                  className={`absolute inset-0 h-full w-full object-contain ${i === activeIndex ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </div>
          <div ref={textRef} className="flex flex-col justify-center px-5 md:px-8 lg:px-0 pb-6 lg:pb-0">
            <div className="h-auto lg:h-[40vh]">
              <div data-hero className="font-jost italic font-light uppercase tracking-wider text-[1.25rem] sm:text-[1.5rem] lg:text-[2rem] leading-none lg:pl-2 text-[#0B7A55]">
                {active.name}
              </div>
              <h1 data-hero className="font-jost italic font-semibold uppercase text-[2.5rem] sm:text-[3.5rem] lg:text-[5rem] leading-none">
                {active.tagline}
              </h1>
              <p data-hero className="font-inter font-light text-sm sm:text-base">
                {active.description}
              </p>
              <button data-hero onClick={shopHero} className="font-jost italic flex items-center justify-center gap-2 px-3 py-1 border border-black mt-3 focus:none focus:outline-none rounded-full bg-[#0B7A55] text-white">
                {active.cta} <LuArrowRight/>
              </button>
            </div>
          </div>
        </div>
        <div className="flex h-[10vh] w-full justify-between items-center px-5 lg:px-10 lg:absolute lg:bottom-0 lg:right-0">
          <div className="w-[40vw] md:w-[25vw] lg:w-[15vw] flex justify-between gap-1">
            {Herofootwear.map((item, i) => (
              <button
                key={item.name}
                onClick={() => goTo(i)}
                aria-label={`Go to ${item.name}`}
                className="w-full py-2 focus:outline-none"
              >
                <span className="block relative h-[5px] w-full border border-black rounded-full overflow-hidden">
                  <span
                    ref={i === activeIndex ? progressRef : null}
                    className="absolute inset-0 bg-[#0B7A55] origin-left"
                    style={i === activeIndex ? undefined : { transform: `scaleX(${i < activeIndex ? 1 : 0})` }}
                  />
                </span>
              </button>
            ))}
          </div>

          <div className="text-md font-inter flex gap-3" >
            <button onClick={prev} className="focus:outline-none outline-none appearance-none" ><LuArrowLeft/></button>
            <button onClick={next} className="focus:outline-none outline-none appearance-none"><LuArrowRight/></button>
          </div>
        </div>
      </main>

      {/* Posters */}
      <section className="min-h-0 lg:h-[90vh] py-12 lg:py-0 bg-[#E5E5E5] flex flex-col justify-center gap-8 items-center" >
        <div className="h-fit flex flex-col md:flex-row items-center justify-between gap-6 md:gap-3 lg:gap-0 px-5 md:px-6 lg:px-8 w-full lg:w-[80%] self-center mx-auto">
          <Link to="/newarrivals" className="relative w-full max-w-sm md:max-w-none md:w-[31%] lg:w-auto aspect-[3/4] h-auto lg:h-[60vh] bg-cover bg-center group overflow-hidden block"  style={{ backgroundImage: `url(${CycleRidingShoeShot})` }}>
            <div className="font-jost text-[2rem] px-2 text-white italic [text-shadow:2px_2px_4px_rgba(0,0,0,0.7)] font-semibold group-hover:-translate-y-3/4 transition-all ease-out duration-200" ># New Arrivals</div>
            <div className="font-inter text-[1rem] text-[#0B7A55] px-2 py-1 [text-shadow:2px_2px_4px_rgba(0,0,0,0.2)] absolute bottom-0 right-0 bg-white w-full flex items-center justify-center group-hover:translate-y-3/4 transition-all ease-out duration-200" ><span>Shop Now</span></div>
          </Link>
          <Link to="/trending-now" className="group relative w-full max-w-sm md:max-w-none md:w-[31%] lg:w-auto aspect-[3/4] h-auto lg:h-[60vh] bg-cover bg-center overflow-hidden block" style={{ backgroundImage: `url(${SkateShotShoe})` }} >
              <div className="font-jost text-[2rem] text-white italic [text-shadow:2px_2px_4px_rgba(0,0,0,0.7)] font-semibold group-hover:-translate-y-3/4 transition-all ease-out duration-200" ># Trending Now</div>
              <div className="font-inter text-[1rem] text-[#0B7A55] px-2 py-1 [text-shadow:2px_2px_4px_rgba(0,0,0,0.2)] absolute bottom-0 right-0 bg-white w-full flex items-center justify-center group-hover:translate-y-3/4 transition-all ease-out duration-200" ><span>Shop Now</span></div>
          </Link>
          <Link to="/limited-edition" className="group relative w-full max-w-sm md:max-w-none md:w-[31%] lg:w-auto aspect-[3/4] h-auto lg:h-[60vh] bg-cover bg-center overflow-hidden block" style={{ backgroundImage: `url(${SkyHighDrewknotRoadTrip})` }} >
            <div className="font-jost text-[2rem] px-2 text-white italic [text-shadow:2px_2px_4px_rgba(0,0,0,0.7)] font-semibold group-hover:-translate-y-3/4 transition-all ease-out duration-200" ># Limited Edition</div>
            <div className="font-inter text-[1rem] text-[#0B7A55] px-2 py-1 [text-shadow:2px_2px_4px_rgba(0,0,0,0.2)] absolute bottom-0 right-0 bg-white w-full flex items-center justify-center group-hover:translate-y-3/4 transition-all ease-out duration-200" ><span>Shop Now</span></div>
          </Link>
        </div>
        <button onClick={() => navigate("/shop")} className="px-3 py-1 rounded-full border border-[#0B7A55] text-[#0B7A55] text-sm" >Explore All Products</button>
      </section>

                 {/* Marquee strip */}
      <div className="bg-[#0B7A55] text-white overflow-hidden py-3 font-jost italic uppercase tracking-wider text-xs md:text-sm">
        <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
        <div className="flex w-max gap-12 whitespace-nowrap" style={{ animation: "marquee 25s linear infinite" }}>
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12">
              <span>Footwear for everyone</span><span>•</span>
              <span>Free shipping over ₹1,999</span><span>•</span>
              <span>30-day easy returns</span><span>•</span>
              <span>Sneakers to juttis</span><span>•</span>
              <span>New arrivals every week</span><span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Shop by type */}
      <section className="bg-gradient-to-b from-[#E5E5E5] to-white py-12 lg:py-20 px-5 md:px-8 lg:px-[10%]">
        <div className="mb-6 lg:mb-10">
          <div className="font-jost italic font-light uppercase tracking-wider text-[1rem] lg:text-[1.2rem] text-[#0B7A55]">find your pair</div>
          <h2 className="font-jost italic font-semibold uppercase text-[2.25rem] md:text-[3rem] lg:text-[3.5rem] leading-none">shop by type.</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {types.map((t) => (
            <Link to={`/${t.name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`} key={t.name} className="group relative cursor-pointer overflow-hidden block">
              <ImgSlot image={t.image} className="aspect-square w-full group-hover:scale-105 transition-transform duration-300 ease-out" />
              <div className="absolute bottom-0 left-0 w-full flex items-center justify-between bg-white px-3 py-2">
                <span className="font-jost italic font-medium">{t.name}</span>
                <LuArrowRight className="text-[#0B7A55] -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-200" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="bg-white pb-12 lg:pb-20 px-5 md:px-8 lg:px-[10%]">
        <div className="flex items-end justify-between gap-4 mb-6 lg:mb-10">
          <div>
            <div className="font-jost italic font-light uppercase tracking-wider text-[1rem] lg:text-[1.2rem] text-[#0B7A55]">customer favourites</div>
            <h2 className="font-jost italic font-semibold uppercase text-[2.25rem] md:text-[3rem] lg:text-[3.5rem] leading-none">best sellers.</h2>
          </div>
          <button onClick={() => navigate("/shop")} className="shrink-0 whitespace-nowrap flex items-center gap-2 font-jost italic text-sm border-b border-black pb-1 hover:text-[#0B7A55] hover:border-[#0B7A55] transition-colors">
            View all <LuArrowRight />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 md:gap-x-6 gap-y-8 lg:gap-y-10">
          {products.map((p) => (
            <div key={p.name} className="group cursor-pointer">
              <div className="relative overflow-hidden bg-[#F2F2F2]">
                <Link to={`/product/${productIds[p.name] || 1}`} aria-label={`View ${p.name}`}><ImgSlot image={p.image} className="aspect-[4/5] w-full group-hover:scale-105 transition-transform duration-300 ease-out" /></Link>
                <span className="absolute top-3 left-3 bg-black text-white font-jost italic text-xs px-3 py-1 rounded-full">{p.tag}</span>
                <button onClick={() => setActionMessage(`${p.name} added to your wishlist`)} aria-label="Add to wishlist" className="absolute top-3 right-3 bg-white p-2 rounded-full hover:text-[#0B7A55]"><LuHeart /></button>
                <button onClick={() => setActionMessage(`${p.name} added to cart`)} className="absolute bottom-0 left-0 w-full bg-[#0B7A55] text-white font-jost italic py-2 translate-y-0 lg:translate-y-full lg:group-hover:translate-y-0 transition-transform duration-200 ease-out">
                  Add to Cart
                </button>
              </div>
              <div className="mt-3">
                <div className="font-inter text-xs uppercase tracking-wider text-[#0B7A55]">{p.cat}</div>
                <div className="flex justify-between items-center gap-2">
                  <Link to={`/product/${productIds[p.name] || 1}`} className="font-jost italic font-medium hover:text-[#0B7A55]">{p.name}</Link>
                  <span className="font-inter text-sm shrink-0">{p.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop for: Men / Women / Kids */}
      <section className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-[85vh] bg-black">
        {audiences.map((a) => (
          <Link to={`/${a.name.toLowerCase()}`} key={a.name} className="group relative overflow-hidden cursor-pointer h-[60vh] md:h-auto block">
            <ImgSlot
              image={a.image}
              className="h-full w-full bg-[#2a2a2a] text-white/60 border-white/20 group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="absolute bottom-0 left-0 w-full p-5 lg:p-8 flex flex-col items-start gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-0 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="font-jost italic font-semibold uppercase text-[2rem] md:text-[2.25rem] lg:text-[3rem] leading-none text-white">{a.name}</h3>
              <span className="flex items-center gap-2 font-jost italic text-white text-sm border-b border-white pb-1 group-hover:text-[#0B7A55] group-hover:border-[#0B7A55] transition-colors">
                Shop {a.name} <LuArrowRight />
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* Shop by occasion */}
      <section className="bg-[#E5E5E5] py-12 lg:py-20 pl-5 md:pl-8 lg:pl-[10%]">
        <div className="mb-6 lg:mb-10 pr-5 md:pr-8 lg:pr-[10%]">
          <div className="font-jost italic font-light uppercase tracking-wider text-[1rem] lg:text-[1.2rem] text-[#0B7A55]">for every moment</div>
          <h2 className="font-jost italic font-semibold uppercase text-[2.25rem] md:text-[3rem] lg:text-[3.5rem] leading-none">shop by occasion.</h2>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-4 pr-5 md:pr-8 lg:pr-[10%] [scrollbar-width:none]">
          {occasions.map((o) => (
            <Link to={`/${o.name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`} key={o.name} className="group relative shrink-0 w-[60vw] sm:w-[40vw] md:w-[30vw] lg:w-[18vw] aspect-[3/4] overflow-hidden cursor-pointer block">
              <ImgSlot image={o.image} className="h-full w-full group-hover:scale-105 transition-transform duration-300 ease-out" />
              <div className="absolute bottom-0 w-full bg-white px-3 py-2 font-jost italic font-medium group-hover:text-[#0B7A55] transition-colors">
                {o.name}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Ethnic / heritage banner */}
      <section className="grid grid-cols-1 lg:grid-cols-2 h-auto lg:h-[90vh] bg-black text-white">
        <div className="flex flex-col justify-center px-5 md:px-8 lg:px-[8%] py-12 lg:py-0 gap-4">
          <div className="font-jost italic font-light uppercase tracking-wider text-[1.2rem] lg:text-[1.5rem] text-[#0B7A55]">rooted in tradition</div>
          <h2 className="font-jost italic font-semibold uppercase text-[2.25rem] md:text-[3rem] lg:text-[4rem] leading-none">juttis, mojaris &amp; kolhapuris.</h2>
          <p className="font-inter font-light text-white/70 max-w-md">
            Handcrafted by artisans, finished with embroidery, mirror work and hand-braided leather. Footwear that carries
            generations of craft, made comfortable enough for everyday wear.
          </p>
          <button onClick={() => navigate("/ethnic-footwear")} className="font-jost italic flex items-center gap-2 px-4 py-1.5 w-fit rounded-full bg-[#0B7A55] text-white hover:bg-white hover:text-black transition-colors">
            Explore ethnic footwear <LuArrowRight />
          </button>
        </div>
        <ImgSlot
          desc="Large editorial photo: close-up of a woman in a deep red lehenga seated on a carved wooden jharokha bench, her feet in gold-embroidered mojaris resting on a patterned rug, a pair of tan Kolhapuris and mirror-work juttis placed beside her, warm tungsten light, rich shallow depth of field. Portrait crop filling the entire right half."
          className="order-first lg:order-none h-[50vh] md:h-[60vh] lg:h-full w-full bg-[#2a2a2a] text-white/60 border-white/20"
          image={Ethnic}
        />
      </section>

      {/* Sale banner */}
      <section className="bg-white py-12 lg:py-20 px-5 md:px-8 lg:px-[10%]">
        <div className="relative overflow-hidden bg-[#0B7A55] text-white grid grid-cols-1 lg:grid-cols-2 items-center">
          <div className="p-6 md:p-12 flex flex-col gap-4">
            <div className="font-jost italic font-light uppercase tracking-wider text-[1.2rem] lg:text-[1.5rem]">limited time</div>
            <h2 className="font-jost italic font-semibold uppercase text-[2.75rem] md:text-[4rem] lg:text-[5rem] leading-none">up to 50% off.</h2>
            <p className="font-inter font-light text-white/80 max-w-sm">Season-end deals across sneakers, formals, sandals and more. While stocks last.</p>
            <button onClick={() => navigate("/sale")} className="font-jost italic flex items-center gap-2 px-4 py-1.5 w-fit rounded-full bg-white text-black hover:bg-black hover:text-white transition-colors">
              Shop the Sale <LuArrowRight />
            </button>
          </div>
          <ImgSlot
            desc="Banner image: a playful flat-lay of five different shoes (white sneaker, black heel, tan loafer, brown sandal, maroon mojari) fanned out in a loose arc on a solid green background, each with a small white price-tag swing label, soft overhead lighting, fills the entire right half edge to edge."
            className="h-full min-h-[40vh] w-full bg-[#0a6646] text-white/70 border-white/30"
            image={Sale}
          />
        </div>
      </section>

      {/* Why us */}
      <section className="bg-white pb-12 lg:pb-20 px-5 md:px-8 lg:px-[10%]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col items-start gap-3 border-t border-black pt-6">
              <div className="text-[#0B7A55] text-3xl">{f.icon}</div>
              <h3 className="font-jost italic font-semibold uppercase text-xl">{f.title}</h3>
              <p className="font-inter font-light text-sm text-black/70">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-[#E5E5E5] py-12 lg:py-20 px-5 md:px-8 lg:px-[10%]">
        <h2 className="font-jost italic font-semibold uppercase text-[2.25rem] md:text-[3rem] lg:text-[3.5rem] leading-none mb-6 lg:mb-10">
          loved by <span className="text-[#0B7A55]">our customers.</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white p-6 flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-200">
              <div className="flex gap-1 text-[#0B7A55]">
                {[...Array(5)].map((_, i) => <LuStar key={i} className="fill-current" />)}
              </div>
              <p className="font-inter font-light text-sm">“{r.text}”</p>
              <div className="flex items-center gap-3 mt-auto">
                <ImgSlot desc="Avatar: round close-cropped headshot of a smiling person." className="h-10 w-10 rounded-full !p-0 !text-[0px]" />
                <span className="font-jost italic font-medium">{r.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#0B7A55] text-white py-12 lg:py-20 px-5 md:px-8 lg:px-[10%] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-10">
        <div>
          <h2 className="font-jost italic font-semibold uppercase text-[2rem] md:text-[2.5rem] lg:text-[3rem] leading-none">first to know. first to wear.</h2>
          <p className="font-inter font-light mt-3 text-white/80">Get early access to new arrivals and 10% off your first order.</p>
        </div>
        <div className="flex w-full lg:w-[40%] bg-white rounded-full p-1">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 min-w-0 px-4 font-inter text-sm text-black bg-transparent outline-none focus:outline-none"
          />
          <button onClick={() => setActionMessage("Thanks for subscribing!")} className="flex items-center gap-2 whitespace-nowrap bg-black text-white font-jost italic px-4 py-2 rounded-full">
            Subscribe <LuArrowRight />
          </button>
        </div>
      </section>

      {actionMessage && <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-black px-5 py-3 text-sm text-white shadow-lg">{actionMessage}<button onClick={() => setActionMessage("")} className="ml-3 text-white/70">×</button></div>}

      {/* Footer */}

    </>
  )
}

export default Home