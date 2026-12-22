import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LuHeart, LuLogOut, LuMapPin, LuPackage, LuTrash2, LuUser } from "react-icons/lu";

// TODO: replace with data from your API
const USER = { name: "Aarav Mehta", email: "aarav@example.com", phone: "9876543210" };
const ORDERS = [
  { id: "ORD-1042", date: "14 Dec 2026", items: "Court Classic Sneaker", total: 3499, status: "Delivered" },
  { id: "ORD-1057", date: "20 Dec 2026", items: "Embroidered Mojari × 2", total: 3998, status: "Shipped" },
];
const ADDRESSES = [
  { id: 1, type: "Home", text: "Flat 4B, Rose Residency, MG Road, Jaipur, Rajasthan – 302001" },
  { id: 2, type: "Work", text: "2nd Floor, Tech Park, Tonk Road, Jaipur, Rajasthan – 302015" },
];
const TABS = [
  { key: "details", label: "My details", icon: <LuUser /> },
  { key: "orders", label: "My orders", icon: <LuPackage /> },
  { key: "addresses", label: "Addresses", icon: <LuMapPin /> },
];

const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;
const inputCls =
  "w-full min-w-0 font-inter text-sm border border-black/20 rounded-full px-4 py-2.5 bg-white outline-none focus:border-[#0B7A55]";
const btnCls =
  "font-jost italic text-sm px-6 py-2.5 rounded-full bg-black text-white hover:bg-[#0B7A55] transition-colors";

const Profile = ({ initialTab = "details" }) => {
  const navigate = useNavigate();
  const [tab, setTab] = useState(initialTab);
  const [user, setUser] = useState(USER);
  const [form, setForm] = useState(USER);
  const [addresses, setAddresses] = useState(ADDRESSES);
  const [message, setMessage] = useState("");

  const change = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    setMessage("");
  };

  const save = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !/^[6-9]\d{9}$/.test(form.phone)) {
      setMessage("Enter a name, a valid email and a 10-digit mobile number.");
      return;
    }
    setUser(form); // TODO: send to your API
    setMessage("Details saved.");
  };

  const logout = () => {
    setMessage("You have been logged out.");
    navigate("/");
  };

  return (
    <main className="min-h-screen bg-[#E5E5E5] pt-20 lg:pt-24 pb-20 px-4 sm:px-[5%] lg:px-[8%]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4 min-w-0">
          <span className="h-16 w-16 shrink-0 rounded-full bg-[#0B7A55] text-white flex items-center justify-center font-jost italic text-2xl">
            {user.name.charAt(0)}
          </span>
          <div className="min-w-0">
            <div className="font-jost italic font-light uppercase tracking-wider text-[#0B7A55]">my account</div>
            <h1 className="font-jost italic font-semibold uppercase text-2xl sm:text-[2rem] leading-none break-words">
              {user.name}.
            </h1>
          </div>
        </div>
        <Link to="/wishlist" className="flex items-center gap-2 font-jost italic text-sm border-b border-black pb-1 hover:text-[#0B7A55]">
          <LuHeart /> My wishlist
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[16rem_minmax(0,1fr)] gap-6 items-start">
        {/* Menu: scrolls sideways on phones, sidebar on large screens */}
        <aside className="bg-white p-3 flex gap-2 overflow-x-auto lg:flex-col lg:sticky lg:top-24">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full font-jost italic text-sm transition-colors ${
                tab === t.key ? "bg-[#0B7A55] text-white" : "hover:text-[#0B7A55]"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
          <button onClick={logout} className="shrink-0 flex items-center gap-2 px-4 py-2 font-jost italic text-sm hover:text-red-600">
            <LuLogOut /> Log out
          </button>
        </aside>

        <section className="bg-white p-4 sm:p-6 min-w-0">
          <h2 className="font-jost italic font-semibold uppercase text-2xl mb-5">
            {TABS.find((t) => t.key === tab).label}.
          </h2>

          {tab === "details" && (
            <form onSubmit={save} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
              {[
                ["name", "Full name", "text"],
                ["phone", "Mobile number", "tel"],
                ["email", "Email", "email"],
              ].map(([key, label, type]) => (
                <label key={key} className={`flex flex-col gap-1.5 ${key === "email" ? "sm:col-span-2" : ""}`}>
                  <span className="font-inter text-xs uppercase tracking-wider text-black/60">{label}</span>
                  <input type={type} value={form[key]} onChange={change(key)} className={inputCls} />
                </label>
              ))}
              <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
                <button type="submit" className={btnCls}>Save changes</button>
                {message && <span role="status" className="font-inter text-sm">{message}</span>}
              </div>
            </form>
          )}

          {tab === "orders" && (
            <ul className="flex flex-col gap-3">
              {ORDERS.map((o) => (
                <li key={o.id} className="border border-black/15 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <Link to={`/product/${o.items.includes("Mojari") ? 14 : 1}`} className="font-jost italic font-semibold hover:text-[#0B7A55]">{o.items}</Link>
                    <div className="font-inter text-xs text-black/60">{o.id} · {o.date}</div>
                  </div>
                  <div className="flex items-center justify-between gap-4 font-inter text-sm">
                    <span className="px-3 py-1 rounded-full bg-[#0B7A55]/10 text-[#0B7A55] text-xs">{o.status}</span>
                    <span className="font-medium">{fmt(o.total)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {tab === "addresses" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {addresses.map((a) => (
                <div key={a.id} className="border border-black/15 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-jost italic font-semibold uppercase">{a.type}</span>
                    <button
                      onClick={() => setAddresses(addresses.filter((x) => x.id !== a.id))}
                      aria-label={`Remove ${a.type} address`}
                      className="p-1 hover:text-red-600"
                    >
                      <LuTrash2 />
                    </button>
                  </div>
                  <p className="font-inter font-light text-sm mt-2">{a.text}</p>
                </div>
              ))}
              {addresses.length === 0 && <p className="font-inter text-sm text-black/60">No saved addresses.</p>}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Profile;