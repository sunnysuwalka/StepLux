import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowLeft,
  LuArrowRight,
  LuBanknote,
  LuCheck,
  LuCreditCard,
  LuLock,
  LuPackageCheck,
  LuPencil,
  LuShieldCheck,
  LuTag,
  LuTruck,
  LuX,
  LuZap,
} from "react-icons/lu";

/* ----------------------------- helpers / ui ----------------------------- */

const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

const ImgSlot = ({ desc, className = "" }) => (
  <div
    className={`flex items-center justify-center text-center p-2 overflow-hidden bg-[#d6d6d6] border border-dashed border-black/30 font-inter text-[10px] leading-tight italic text-black/60 ${className}`}
  >
    {desc}
  </div>
);

const inputCls = (err) =>
  `w-full font-inter text-sm border rounded-full px-4 py-2.5 bg-white outline-none focus:outline-none focus:border-[#0B7A55] transition-colors ${
    err ? "border-red-500" : "border-black/20"
  }`;

const Field = ({ label, error, className = "", children }) => (
  <label className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
    <span className="font-inter text-xs uppercase tracking-wider text-black/60">{label}</span>
    {children}
    {error && <span className="font-inter text-xs text-red-600 pl-3">{error}</span>}
  </label>
);

/* ------------------------------ hardcoded data ------------------------------ */
// TODO: read these from your cart store instead (same items the Cart page shows)

const ITEMS = [
  {
    id: 1, name: "Court Classic Sneaker", color: "White / Green", size: "UK 8", qty: 1, price: 3499, mrp: 4299,
    desc: "Cart thumbnail: transparent PNG of a clean white leather low-top sneaker with a green heel tab, 3/4 side angle, soft shadow, on a light grey square.",
  },
  {
    id: 2, name: "Embroidered Mojari", color: "Maroon / Gold", size: "UK 7", qty: 2, price: 1999, mrp: 2499,
    desc: "Cart thumbnail: transparent PNG of a pair of maroon mojaris with gold thread embroidery, one shoe angled front-left, the other side-on, soft shadow, on a light grey square.",
  },
];

const FREE_SHIPPING_AT = 1999;
const STANDARD_FEE = 99;
const EXPRESS_FEE = 199;
const COD_FEE = 49;
const PROMOS = { WELCOME10: 0.1, FESTIVE15: 0.15 };

const STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman & Nicobar Islands", "Chandigarh",
  "Dadra & Nagar Haveli and Daman & Diu", "Delhi", "Jammu & Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

const SHIP_METHODS = [
  { key: "standard", label: "Standard delivery", eta: "4–6 business days", icon: <LuTruck /> },
  { key: "express", label: "Express delivery", eta: "1–2 business days", icon: <LuZap /> },
];

const API = import.meta.env.VITE_API_URL ?? "";
const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY_ID; // public key id only, never the secret

const PAY_METHODS = [
  { key: "online", label: "Pay Now", sub: "UPI, cards, net banking & wallets, powered by Razorpay", icon: <LuCreditCard /> },
  { key: "cod", label: "Cash on delivery", sub: `Extra ${fmt(COD_FEE)} handling fee`, icon: <LuBanknote /> },
];

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

const postJson = async (url, body) => {
  const res = await fetch(`${API}${url}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || "Something went wrong");
  return res.json();
};

const STEPS = ["Contact", "Address", "Delivery", "Payment"];

/* -------------------------------- validators -------------------------------- */

const validators = {
  0: ({ contact }) => {
    const e = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact.email.trim())) e.email = "Enter a valid email address";
    if (!/^[6-9]\d{9}$/.test(contact.phone)) e.phone = "Enter a valid 10-digit mobile number";
    return e;
  },
  1: ({ addr }) => {
    const e = {};
    if (addr.name.trim().length < 2) e.name = "Enter the recipient's full name";
    if (addr.line1.trim().length < 5) e.line1 = "Enter your house / flat and street";
    if (!/^\d{6}$/.test(addr.pincode)) e.pincode = "Enter a valid 6-digit pincode";
    if (!addr.city.trim()) e.city = "Enter your city";
    if (!addr.state) e.state = "Select your state";
    return e;
  },
  2: () => ({}),
  3: () => ({}),
};

/* ------------------------------- step wrapper ------------------------------- */

const StepCard = ({ index, title, step, done, summary, onEdit, children }) => {
  const open = step === index;
  const locked = index > step && !done;
  return (
    <section className={`bg-white ${locked ? "opacity-60" : ""}`}>
      <div className="flex items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <span
            className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center font-jost italic font-semibold text-sm ${
              done && !open ? "bg-[#0B7A55] text-white" : open ? "bg-black text-white" : "border border-black/30 text-black/50"
            }`}
          >
            {done && !open ? <LuCheck /> : index + 1}
          </span>
          <div className="min-w-0">
            <h2 className="font-jost italic font-semibold uppercase text-[1.2rem] leading-none">{title}</h2>
            {!open && done && <div className="font-inter font-light text-sm text-black/70 mt-1 truncate">{summary}</div>}
          </div>
        </div>
        {!open && done && (
          <button
            onClick={onEdit}
            className="flex shrink-0 items-center gap-1.5 font-jost italic text-sm text-[#0B7A55] hover:underline outline-none focus:outline-none"
          >
            <LuPencil /> Edit
          </button>
        )}
      </div>
      {open && <div className="px-4 sm:px-5 pb-6 pt-1 border-t border-black/10">{children}</div>}
    </section>
  );
};

const ContinueBtn = ({ onClick, children = "Continue" }) => (
  <button
    onClick={onClick}
    className="mt-5 w-full justify-center sm:w-auto font-jost italic flex items-center gap-2 px-6 py-2.5 rounded-full bg-black text-white hover:bg-[#0B7A55] transition-colors outline-none focus:outline-none"
  >
    {children} <LuArrowRight />
  </button>
);

/* ---------------------------------- page ---------------------------------- */

const Checkout = () => {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState([false, false, false, false]);
  const [errors, setErrors] = useState({});

  const [contact, setContact] = useState({ email: "", phone: "" });
  const [addr, setAddr] = useState({ name: "", line1: "", line2: "", pincode: "", city: "", state: "", type: "Home" });
  const [shipMethod, setShipMethod] = useState("standard");
  const [pay, setPay] = useState({ method: "online" });
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");

  const [code, setCode] = useState("");
  const [promo, setPromo] = useState(null);
  const [promoMsg, setPromoMsg] = useState("");
  const [order, setOrder] = useState(null);

  /* ---- totals ---- */
  const { count, subtotal, mrpTotal, discount, shipping, codFee, total } = useMemo(() => {
    const count = ITEMS.reduce((s, i) => s + i.qty, 0);
    const subtotal = ITEMS.reduce((s, i) => s + i.price * i.qty, 0);
    const mrpTotal = ITEMS.reduce((s, i) => s + i.mrp * i.qty, 0);
    const discount = promo ? Math.round(subtotal * promo.rate) : 0;
    const after = subtotal - discount;
    const shipping = shipMethod === "express" ? EXPRESS_FEE : after >= FREE_SHIPPING_AT ? 0 : STANDARD_FEE;
    const codFee = pay.method === "cod" ? COD_FEE : 0;
    return { count, subtotal, mrpTotal, discount, shipping, codFee, total: after + shipping + codFee };
  }, [promo, shipMethod, pay.method]);

  /* ---- handlers ---- */
  const setC = (k) => (e) => setContact((c) => ({ ...c, [k]: k === "phone" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value }));
  const setA = (k) => (e) => setAddr((a) => ({ ...a, [k]: k === "pincode" ? e.target.value.replace(/\D/g, "").slice(0, 6) : e.target.value }));

  const state = { contact, addr, pay };

  const continueStep = (i) => {
    const errs = validators[i](state);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setDone((d) => d.map((x, idx) => (idx === i ? true : x)));
    setStep(i + 1);
  };

  const orderPayload = () => ({
    // send ids/qty only; the server must work out prices and totals itself
    items: ITEMS.map(({ id, size, qty, color }) => ({ id, size, qty, color })),
    promo: promo?.code ?? null,
    shipMethod,
    paymentMethod: pay.method,
    contact,
    address: addr,
  });

  const finish = (id, method) => {
    setOrder({ id, total, method });
    setPaying(false);
    setPayError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const placeOrder = async () => {
    if (paying) return;

    for (let i = 0; i < 3; i++) {
      const errs = validators[i]({ contact, addr });
      if (Object.keys(errs).length) {
        setErrors(errs);
        setStep(i);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    setPayError("");
    // Frontend showcase mode: complete the checkout locally when no API is configured.
    if (!API) {
      finish(`DEMO-${Date.now().toString().slice(-8)}`, pay.method === "cod" ? "Cash on delivery" : "Demo payment");
      return;
    }
    setPaying(true);

    try {
      /* ---- Cash on delivery ---- */
      if (pay.method === "cod") {
        const { orderId } = await postJson("/api/orders", orderPayload());
        finish(orderId, "Cash on delivery");
        return;
      }

      /* ---- Pay Now (Razorpay) ---- */
      const loaded = await loadRazorpay();
      if (!loaded) throw new Error("Couldn't load the payment window. Check your connection and try again.");

      // server creates the order in your DB + a Razorpay order for the exact total
      const { orderId, razorpayOrderId, amount, currency } = await postJson("/api/payments/create-order", orderPayload());

      const rzp = new window.Razorpay({
        key: RAZORPAY_KEY,
        order_id: razorpayOrderId,
        amount, // in paise, returned by the server
        currency,
        name: "Your Store Name",
        description: `${count} ${count === 1 ? "item" : "items"}`,
        prefill: { name: addr.name, email: contact.email, contact: contact.phone },
        notes: { orderId },
        theme: { color: "#0B7A55" },
        modal: { ondismiss: () => setPaying(false) },
        handler: async (resp) => {
          // resp = { razorpay_payment_id, razorpay_order_id, razorpay_signature }
          try {
            await postJson("/api/payments/verify", { orderId, ...resp });
            finish(orderId, "Razorpay");
          } catch (err) {
            setPayError(err.message || "We couldn't confirm your payment. If money was debited, it will be refunded or confirmed shortly.");
            setPaying(false);
          }
        },
      });

      rzp.on("payment.failed", (r) => {
        setPayError(r.error?.description || "Payment failed. Please try again.");
        setPaying(false);
      });

      rzp.open();
    } catch (err) {
      setPayError(err.message || "Something went wrong. Please try again.");
      setPaying(false);
    }
  };

  const goEdit = (i) => {
    setErrors({});
    setStep(i);
  };

  const applyPromo = () => {
    const c = code.trim().toUpperCase();
    if (PROMOS[c]) {
      setPromo({ code: c, rate: PROMOS[c] });
      setPromoMsg("");
    } else {
      setPromo(null);
      setPromoMsg("Invalid code. Try WELCOME10");
    }
  };

  /* ------------------------------ confirmation ------------------------------ */
  if (order) {
    return (
      <main className="min-h-screen bg-[#E5E5E5] pt-20 lg:pt-24 pb-20 px-4 sm:px-6 flex items-start justify-center">
        <div className="bg-white w-full max-w-2xl p-5 sm:p-10 flex flex-col items-center text-center gap-4 mt-6">
          <span className="h-16 w-16 rounded-full bg-[#0B7A55] text-white flex items-center justify-center text-3xl">
            <LuPackageCheck />
          </span>
          <div className="font-jost italic font-light uppercase tracking-wider text-base sm:text-[1.2rem] text-[#0B7A55]">thank you, {addr.name.split(" ")[0]}</div>
          <h1 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none -mt-2">order placed.</h1>
          <p className="font-inter font-light text-black/70 max-w-sm break-words">
            We've sent a confirmation to <b className="font-medium break-all">{contact.email}</b>. We'll message you on +91 {contact.phone} when it ships.
          </p>

          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-black/10 py-5 my-2 text-left">
            <div className="min-w-0">
              <div className="font-inter text-xs uppercase tracking-wider text-black/50">Order ID</div>
              <div className="font-jost italic font-semibold break-all">{order.id}</div>
            </div>
            <div>
              <div className="font-inter text-xs uppercase tracking-wider text-black/50">{order.method === "Cash on delivery" ? "Pay on delivery" : "Paid via"}</div>
              <div className="font-jost italic font-semibold">{order.method}</div>
            </div>
            <div>
              <div className="font-inter text-xs uppercase tracking-wider text-black/50">Total</div>
              <div className="font-jost italic font-semibold">{fmt(order.total)}</div>
            </div>
          </div>

          <div className="w-full text-left font-inter text-sm break-words">
            <div className="font-inter text-xs uppercase tracking-wider text-black/50 mb-1">Delivering to</div>
            <p className="font-light">
              {addr.name}, {addr.line1}
              {addr.line2 && `, ${addr.line2}`}, {addr.city}, {addr.state} – {addr.pincode}
            </p>
            <p className="text-[#0B7A55] mt-2">
              Estimated delivery: {SHIP_METHODS.find((m) => m.key === shipMethod).eta}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-4">
            <Link
              to="/"
              className="font-jost italic flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B7A55] text-white hover:bg-black transition-colors"
            >
              Continue shopping <LuArrowRight />
            </Link>
            <Link
              to="/orders"
              className="font-jost italic px-5 py-2.5 rounded-full border border-black hover:bg-black hover:text-white transition-colors"
            >
              Track order
            </Link>
          </div>
        </div>
      </main>
    );
  }

  /* --------------------------------- checkout --------------------------------- */
  return (
    <main className="min-h-screen bg-[#E5E5E5] pt-16 pb-20 px-4 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
        <div>
          <div className="font-jost italic font-light uppercase tracking-wider text-base sm:text-[1.2rem] text-[#0B7A55] leading-none mb-1">
            {count} {count === 1 ? "item" : "items"} · secure checkout
          </div>
          <h1 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none">checkout.</h1>
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden md:flex items-center gap-2 font-inter text-xs text-black/60">
            <LuLock className="text-[#0B7A55]" /> 256-bit encrypted
          </span>
          <Link
            to="/cart"
            className="flex items-center gap-2 font-jost italic text-sm border-b border-black pb-1 hover:text-[#0B7A55] hover:border-[#0B7A55] transition-colors"
          >
            <LuArrowLeft /> Back to cart
          </Link>
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-1.5 sm:gap-2 mb-6">
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <span
              className={`font-jost italic text-sm ${
                i === step ? "text-black font-semibold" : done[i] ? "text-[#0B7A55]" : "text-black/40"
              }`}
            >
              {s}
            </span>
            {i < STEPS.length - 1 && <span className={`h-[2px] w-4 sm:w-10 rounded-full ${done[i] ? "bg-[#0B7A55]" : "bg-black/15"}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-6 lg:gap-8 items-start">
        {/* LEFT: steps */}
        <div className="flex min-w-0 flex-col gap-3">
          {/* 1. Contact */}
          <StepCard
            index={0}
            title="Contact"
            step={step}
            done={done[0]}
            summary={`${contact.email} · +91 ${contact.phone}`}
            onEdit={() => goEdit(0)}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <Field label="Email" error={errors.email}>
                <input type="email" value={contact.email} onChange={setC("email")} placeholder="you@example.com" className={inputCls(errors.email)} />
              </Field>
              <Field label="Mobile number" error={errors.phone}>
                <div className="flex">
                  <span className="font-inter text-sm border border-r-0 border-black/20 rounded-l-full pl-4 pr-3 flex items-center bg-[#F2F2F2]">+91</span>
                  <input
                    inputMode="numeric"
                    value={contact.phone}
                    onChange={setC("phone")}
                    placeholder="98765 43210"
                    className={`${inputCls(errors.phone)} min-w-0 !rounded-l-none`}
                  />
                </div>
              </Field>
            </div>
            <ContinueBtn onClick={() => continueStep(0)} />
          </StepCard>

          {/* 2. Address */}
          <StepCard
            index={1}
            title="Shipping address"
            step={step}
            done={done[1]}
            summary={`${addr.name}, ${addr.line1}, ${addr.city} – ${addr.pincode}`}
            onEdit={() => goEdit(1)}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <Field label="Full name" error={errors.name} className="sm:col-span-2">
                <input value={addr.name} onChange={setA("name")} placeholder="Recipient's full name" className={inputCls(errors.name)} />
              </Field>
              <Field label="House / flat, street" error={errors.line1} className="sm:col-span-2">
                <input value={addr.line1} onChange={setA("line1")} placeholder="Flat 4B, Rose Residency, MG Road" className={inputCls(errors.line1)} />
              </Field>
              <Field label="Area, landmark (optional)" className="sm:col-span-2">
                <input value={addr.line2} onChange={setA("line2")} placeholder="Near City Mall" className={inputCls(false)} />
              </Field>
              <Field label="Pincode" error={errors.pincode}>
                {/* TODO: auto-fill city + state from a pincode API */}
                <input inputMode="numeric" value={addr.pincode} onChange={setA("pincode")} placeholder="311001" className={inputCls(errors.pincode)} />
              </Field>
              <Field label="City" error={errors.city}>
                <input value={addr.city} onChange={setA("city")} placeholder="Bhilwara" className={inputCls(errors.city)} />
              </Field>
              <Field label="State" error={errors.state} className="sm:col-span-2">
                <select value={addr.state} onChange={setA("state")} className={`${inputCls(errors.state)} cursor-pointer`}>
                  <option value="">Select state</option>
                  {STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-4">
              <span className="font-inter text-xs uppercase tracking-wider text-black/60">Address type</span>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {["Home", "Work", "Other"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setAddr((a) => ({ ...a, type: t }))}
                    className={`font-jost italic text-sm px-4 py-1 rounded-full border transition-colors outline-none focus:outline-none ${
                      addr.type === t ? "bg-[#0B7A55] border-[#0B7A55] text-white" : "border-black/30 hover:border-[#0B7A55] hover:text-[#0B7A55]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <ContinueBtn onClick={() => continueStep(1)} />
          </StepCard>

          {/* 3. Delivery */}
          <StepCard
            index={2}
            title="Delivery method"
            step={step}
            done={done[2]}
            summary={`${SHIP_METHODS.find((m) => m.key === shipMethod).label} · ${SHIP_METHODS.find((m) => m.key === shipMethod).eta}`}
            onEdit={() => goEdit(2)}
          >
            <div className="flex flex-col gap-3 mt-4">
              {SHIP_METHODS.map((m) => {
                const on = shipMethod === m.key;
                const fee = m.key === "express" ? EXPRESS_FEE : subtotal - discount >= FREE_SHIPPING_AT ? 0 : STANDARD_FEE;
                return (
                  <button
                    key={m.key}
                    onClick={() => setShipMethod(m.key)}
                    className={`flex items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 border text-left transition-colors outline-none focus:outline-none ${
                      on ? "border-[#0B7A55] bg-[#0B7A55]/5" : "border-black/20 hover:border-black/50"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className={`text-xl ${on ? "text-[#0B7A55]" : "text-black/50"}`}>{m.icon}</span>
                      <span>
                        <span className="block font-jost italic font-semibold">{m.label}</span>
                        <span className="block font-inter font-light text-sm text-black/60">{m.eta}</span>
                      </span>
                    </span>
                    <span className={`shrink-0 font-inter text-sm font-medium ${fee === 0 ? "text-[#0B7A55]" : ""}`}>{fee === 0 ? "Free" : fmt(fee)}</span>
                  </button>
                );
              })}
            </div>
            <ContinueBtn onClick={() => continueStep(2)} />
          </StepCard>

          {/* 4. Payment */}
          <StepCard index={3} title="Payment" step={step} done={done[3]} summary="" onEdit={() => goEdit(3)}>
            <div className="flex flex-col gap-3 mt-4">
              {PAY_METHODS.map((m) => {
                const on = pay.method === m.key;
                return (
                  <div key={m.key} className={`border transition-colors ${on ? "border-[#0B7A55]" : "border-black/20"}`}>
                    <button
                      onClick={() => {
                        setPay({ method: m.key });
                        setPayError("");
                      }}
                      className="w-full flex items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 text-left outline-none focus:outline-none"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className={`text-xl ${on ? "text-[#0B7A55]" : "text-black/50"}`}>{m.icon}</span>
                        <span>
                          <span className="block font-jost italic font-semibold">{m.label}</span>
                          <span className="block font-inter font-light text-sm text-black/60">{m.sub}</span>
                        </span>
                      </span>
                      <span className={`h-5 w-5 shrink-0 rounded-full border flex items-center justify-center ${on ? "border-[#0B7A55] bg-[#0B7A55]" : "border-black/30"}`}>
                        {on && <LuCheck className="text-white text-xs" />}
                      </span>
                    </button>

                    {on && m.key === "online" && (
                      <p className="px-4 pb-4 font-inter font-light text-sm text-black/70 flex items-center gap-2">
                        <LuShieldCheck className="text-[#0B7A55] shrink-0" />
                        You'll complete the payment in Razorpay's secure window. We never see or store your card or bank details.
                      </p>
                    )}

                    {on && m.key === "cod" && (
                      <p className="px-4 pb-4 font-inter font-light text-sm text-black/70">
                        Pay in cash or UPI to the delivery partner when your order arrives. A {fmt(COD_FEE)} handling fee applies.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {payError && (
              <p className="mt-4 font-inter text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-2.5">{payError}</p>
            )}

            <button
              onClick={placeOrder}
              disabled={paying}
              className="mt-5 w-full justify-center sm:w-auto font-jost italic flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B7A55] text-white hover:bg-black disabled:opacity-60 disabled:hover:bg-[#0B7A55] transition-colors outline-none focus:outline-none"
            >
              {paying ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" /> Processing…
                </>
              ) : (
                <>
                  <LuLock /> {pay.method === "cod" ? "Place order" : `Pay ${fmt(total)}`}
                </>
              )}
            </button>
          </StepCard>
        </div>

        {/* RIGHT: order summary */}
        <aside className="min-w-0 bg-white p-4 sm:p-6 flex flex-col gap-5 lg:sticky lg:top-[4.25rem] lg:max-h-[calc(100vh-4.75rem)] lg:overflow-y-auto [scrollbar-width:thin]">
          <h2 className="font-jost italic font-semibold uppercase text-[1.2rem] leading-none">order summary.</h2>

          {/* items */}
          <ul className="flex flex-col gap-4">
            {ITEMS.map((item) => (
              <li key={item.id} className="flex gap-3 sm:gap-4">
                <div className="relative shrink-0">
                  <ImgSlot desc={item.desc} className="h-20 w-20" />
                  <span className="absolute -top-2 -right-2 h-5 min-w-5 px-1 rounded-full bg-black text-white font-inter text-[11px] flex items-center justify-center">
                    {item.qty}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-jost italic font-medium leading-tight">{item.name}</div>
                  <div className="font-inter font-light text-xs text-black/60 mt-0.5">
                    {item.color} · {item.size}
                  </div>
                </div>
                <div className="shrink-0 font-inter text-sm font-medium">{fmt(item.price * item.qty)}</div>
              </li>
            ))}
          </ul>

          {/* promo */}
          <div className="border-t border-black/10 pt-4">
            {promo ? (
              <div className="flex items-center justify-between bg-[#0B7A55]/10 text-[#0B7A55] px-4 py-2 rounded-full font-inter text-sm">
                <span className="flex items-center gap-2"><LuTag /> {promo.code} applied</span>
                <button
                  onClick={() => { setPromo(null); setCode(""); }}
                  aria-label="Remove promo"
                  className="outline-none focus:outline-none"
                >
                  <LuX />
                </button>
              </div>
            ) : (
              <>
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
                    className="font-jost italic text-sm px-4 py-1 rounded-full bg-black text-white hover:bg-[#0B7A55] transition-colors outline-none focus:outline-none"
                  >
                    Apply
                  </button>
                </div>
                {promoMsg && <p className="font-inter text-xs text-red-600 mt-2 pl-3">{promoMsg}</p>}
              </>
            )}
          </div>

          {/* totals */}
          <div className="flex flex-col gap-2 font-inter text-sm">
            <div className="flex justify-between">
              <span className="text-black/60">Subtotal</span>
              <span>{fmt(subtotal)}</span>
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
            {codFee > 0 && (
              <div className="flex justify-between">
                <span className="text-black/60">COD handling fee</span>
                <span>{fmt(codFee)}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-end border-t border-black pt-4">
            <div>
              <div className="font-jost italic font-semibold uppercase text-lg leading-none">total</div>
              <div className="font-inter text-xs text-black/50">Inclusive of all taxes</div>
            </div>
            <div className="font-jost italic font-semibold text-3xl leading-none">{fmt(total)}</div>
          </div>

          <div className="font-inter text-xs text-[#0B7A55] -mt-2">You save {fmt(mrpTotal - subtotal + discount)} on this order</div>

          <button
            onClick={placeOrder}
            disabled={paying}
            className="font-jost italic flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#0B7A55] text-white hover:bg-black disabled:opacity-60 disabled:hover:bg-[#0B7A55] transition-colors w-full outline-none focus:outline-none"
          >
            {paying ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" /> Processing…
              </>
            ) : (
              <>
                <LuLock /> {pay.method === "cod" ? "Place order" : `Pay ${fmt(total)}`}
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 font-inter text-xs text-black/60">
            <LuShieldCheck className="text-[#0B7A55]" /> Your payment details are safe with us
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Checkout;