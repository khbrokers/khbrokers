"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import { COUNTRY_CODES } from "@/config/countries.config";
import { investHeroConfig, investDownloadConfig, investStatsConfig } from "@/config/invest.config";
import {
  FaDollarSign,
  FaChartLine,
  FaPercent,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaBriefcase,
  FaChevronDown,
  FaHandshake,
  FaCheck,
  FaTag,
} from "react-icons/fa";

const PURPLE = "#8C52FF";

const INTEREST_OPTIONS = [
  "I'm interested in...",
  "Buying a Business",
  "Selling My Business",
  "Getting a Valuation",
  "General Enquiry",
];

const STATS_ICONS: Record<string, React.ReactNode> = {
  dollar: <FaDollarSign className="h-5 w-5 sm:h-6 sm:w-6" />,
  handshake: <FaHandshake className="h-5 w-5 sm:h-6 sm:w-6" />,
  tag: <FaTag className="h-5 w-5 sm:h-6 sm:w-6" />,
  chart: <FaChartLine className="h-5 w-5 sm:h-6 sm:w-6" />,
};

function CustomSelect({
  value,
  options,
  onChange,
  error = false,
}: {
  value: string;
  options: string[];
  onChange: (v: string) => void;
  error?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isPlaceholder = value === options[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between rounded-2xl border-0 bg-white px-4 py-3.5 text-[15px] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8C52FF]/30 sm:px-5 sm:py-4 ${
          isPlaceholder ? "text-zinc-400" : "text-zinc-900"
        } ${error && isPlaceholder ? "ring-2 ring-red-400/50" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="truncate">{value}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="#717171"
          className={`h-4 w-4 shrink-0 ml-2 transition-transform duration-200 sm:h-[18px] sm:w-[18px] ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-[220px] overflow-y-auto rounded-xl border border-zinc-200/90 bg-white py-1 shadow-xl scrollbar-hide"
        >
          {options.map((opt) => (
            <li
              key={opt}
              role="option"
              aria-selected={value === opt}
              onClick={() => { onChange(opt); setOpen(false); }}
              className={`cursor-pointer px-4 py-3 text-[14px] transition-colors first:rounded-t-[11px] last:rounded-b-[11px] active:bg-zinc-100 sm:py-2.5 sm:text-[15px] ${
                value === opt
                  ? "bg-[#8C52FF]/10 text-zinc-900 font-medium"
                  : "text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const STATS_BLOCK = (
  <div className="stagger-child mx-auto mt-8 grid max-w-6xl grid-cols-2 gap-3 sm:mt-10 sm:gap-4 md:mt-12 md:grid-cols-4 md:gap-6">
    {investStatsConfig.map((item) => (
      <div
        key={item.icon}
        className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm sm:gap-4 sm:rounded-2xl sm:p-5 md:rounded-[25px] md:p-6"
        style={{
          boxShadow: "0 2px 12px rgba(163, 106, 246, 0.08)",
          border: "2px solid transparent",
          background:
            "linear-gradient(white, white) padding-box, linear-gradient(to bottom, #DFC5FF, #F1E7FD) border-box",
          backgroundClip: "padding-box, border-box",
        }}
      >
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white sm:h-11 sm:w-11 md:h-12 md:w-12"
          style={{
            background:
              "linear-gradient(to bottom, rgba(234, 217, 255, 0.7), rgba(163, 99, 244, 0.7))",
          }}
        >
          {STATS_ICONS[item.icon]}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div
            className="text-[22px] font-semibold leading-none sm:text-[28px] md:text-[32px] lg:text-[36px]"
            style={{
              background: "linear-gradient(135deg, #a36af6 0%, #7c3aed 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {item.stat}
          </div>
          <p className="text-[12px] font-medium leading-snug text-zinc-600 sm:text-[14px] md:text-[15px]">
            {item.description}
          </p>
        </div>
      </div>
    ))}
  </div>
);

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState(
    // COUNTRY_CODES.find((c) => c.country === "US") ?? COUNTRY_CODES[0]
    COUNTRY_CODES.find((c) => c.country === "United States") ?? COUNTRY_CODES[0]
  );
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const countryRef = useRef<HTMLDivElement>(null);
  const countrySearchRef = useRef<HTMLInputElement>(null);
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSelectError, setShowSelectError] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (countryRef.current && !countryRef.current.contains(e.target as Node)) {
        setCountryOpen(false);
        setCountrySearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (interest === INTEREST_OPTIONS[0]) {
      setShowSelectError(true);
      return;
    }
    setShowSelectError(false);
    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: phone ? `${countryCode.code}${phone.replace(/\D/g, "")}` : "",
          interest,
          message,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setSuccess(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-2xl border-0 bg-white px-4 py-3.5 text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#8C52FF]/30 sm:px-5 sm:py-4";

  return (
    <section className="w-full bg-[#F5EEFD] px-4 py-6 pb-20 sm:px-6 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
          {/* LEFT — Form */}
          <div>
            {success ? (
              <div className="flex flex-col items-center justify-center rounded-2xl bg-[#8C52FF]/5 px-8 py-16 text-center">
                <div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${PURPLE}20` }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke={PURPLE}
                    className="h-7 w-7"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-[20px] font-semibold text-zinc-900">Message Sent!</h3>
                <p className="mt-2 text-[15px] text-zinc-500">
                  Thanks for reaching out. We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-600">
                    {error}
                  </div>
                )}

                {/* Full Name */}
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  required
                  className={inputClass}
                />

                {/* Email + Phone */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    required
                    className={inputClass}
                  />

                  {/* Phone with country code */}
                  <div ref={countryRef} className="relative flex w-full">
                    <button
                      type="button"
                      onClick={() => setCountryOpen((o) => !o)}
                      className="flex shrink-0 items-center gap-1.5 rounded-l-2xl border-0 bg-white pl-3 pr-2 py-3.5 text-[14px] text-zinc-700 transition-colors hover:bg-zinc-200/80 focus:outline-none focus:ring-2 focus:ring-[#8C52FF]/30 sm:pl-4 sm:pr-2.5 sm:py-4 sm:text-[15px]"
                      aria-haspopup="listbox"
                      aria-expanded={countryOpen}
                      aria-label="Select country code"
                    >
                      {/* <span>{countryCode.flag}</span> */}
                      <img
                        src={`https://flagcdn.com/24x18/${countryCode.iso}.png`}
                        alt={countryCode.country}
                        className="h-4 w-5 rounded-sm object-cover"
                      />
                      <span>{countryCode.code}</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="#717171"
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${countryOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "");
                        if (countryCode.code === "+1") {
                          let formatted = "";
                          if (digits.length > 0) formatted += `(${digits.slice(0, 3)}`;
                          if (digits.length >= 3) formatted += `) `;
                          if (digits.length > 3) formatted += digits.slice(3, 6);
                          if (digits.length >= 6) formatted += `-`;
                          if (digits.length > 6) formatted += digits.slice(6, 10);
                          setPhone(formatted);
                        } else {
                          setPhone(digits);
                        }
                      }}
                      placeholder="(205) 938-1352"
                      className="w-full min-w-0 rounded-r-2xl border-0 bg-white px-3 py-3.5 text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#8C52FF]/30 sm:px-4 sm:py-4"
                    />
                    {countryOpen && (
                      <div className="absolute left-0 right-0 top-full z-50 mt-1.5 rounded-xl border border-zinc-200/90 bg-white shadow-xl">
                        <div className="p-2">
                          <input
                            ref={countrySearchRef}
                            type="text"
                            value={countrySearch}
                            onChange={(e) => setCountrySearch(e.target.value)}
                            placeholder="Search country..."
                            className="w-full rounded-lg border-0 bg-white px-3 py-2 text-[13px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#8C52FF]/30 sm:text-[14px]"
                            autoFocus
                          />
                        </div>
                        <ul role="listbox" className="max-h-[180px] overflow-y-auto py-1 scrollbar-hide">
                          {COUNTRY_CODES.filter((c) => {
                            const q = countrySearch.toLowerCase();
                            return c.country.toLowerCase().includes(q) || c.code.includes(q);
                          }).map((c) => (
                            <li
                              key={`${c.country}-${c.code}`}
                              role="option"
                              aria-selected={countryCode.country === c.country}
                              onClick={() => {
                                setCountryCode(c);
                                setCountryOpen(false);
                                setCountrySearch("");
                                const digits = phone.replace(/\D/g, "");
                                if (c.code === "+1" && digits) {
                                  let formatted = "";
                                  if (digits.length > 0) formatted += `(${digits.slice(0, 3)}`;
                                  if (digits.length >= 3) formatted += `) `;
                                  if (digits.length > 3) formatted += digits.slice(3, 6);
                                  if (digits.length >= 6) formatted += `-`;
                                  if (digits.length > 6) formatted += digits.slice(6, 10);
                                  setPhone(formatted);
                                } else {
                                  setPhone(digits);
                                }
                              }}
                              className={`flex cursor-pointer items-center gap-2.5 px-4 py-2.5 text-[14px] transition-colors active:bg-white sm:text-[15px] ${
                                countryCode.country === c.country
                                  ? "bg-[#8C52FF]/10 text-zinc-900 font-medium"
                                  : "text-zinc-700 hover:bg-white"
                              }`}
                            >
                              {/* <span>{c.flag}</span> */}
                              <img
  src={`https://flagcdn.com/24x18/${c.iso}.png`}
  alt={c.country}
  className="h-4 w-5 rounded-sm object-cover"
/>
                              <span>{c.country}</span>
                              <span className="text-zinc-400">{c.code}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Interest dropdown */}
                <CustomSelect
                  value={interest}
                  options={INTEREST_OPTIONS}
                  onChange={(v) => { setInterest(v); setShowSelectError(false); }}
                  error={showSelectError}
                />

                {/* Message */}
                <div className="rounded-2xl bg-white px-4 py-3.5 sm:px-5 sm:py-4">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Anything else you'd like to share..."
                    rows={5}
                    className="w-full resize-none border-0 bg-transparent text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cursor-pointer rounded-full border-2 border-[#f7efff80] bg-[#a36af6] px-4 py-2.5 text-[13px] font-medium text-white shadow-[inset_0_4px_14px_white] transition-colors hover:bg-[#6d28d9] disabled:cursor-not-allowed disabled:opacity-70 sm:px-[20px] sm:py-[10px] sm:text-[16px] md:px-[30px] md:py-5 md:text-[18px]"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

          {/* RIGHT — Contact details */}
          <div className="flex flex-col gap-6 lg:pt-2">
            {/* Email card */}
            <div className="rounded-2xl bg-white px-6 py-6">
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${PURPLE}15` }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke={PURPLE}
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
              </div>
              <p className="text-[13px] font-medium text-zinc-500 uppercase tracking-wide">Email us</p>
              <a
                href="mailto:acquire@khbrokers.com"
                className="mt-1 block text-[15px] font-semibold text-zinc-900 hover:underline"
                style={{ color: PURPLE }}
              >
                acquire@khbrokers.com
              </a>
            </div>

            {/* Response time card */}
            <div className="rounded-2xl bg-white px-6 py-6">
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${PURPLE}15` }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke={PURPLE}
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <p className="text-[13px] font-medium text-zinc-500 uppercase tracking-wide">Response time</p>
              <p className="mt-1 text-[15px] font-semibold text-zinc-900">Within 24 hours</p>
              <p className="mt-1 text-[13px] text-zinc-500">
                We typically respond to all inquiries within one business day.
              </p>
            </div>

            {/* Extra note */}
            <div className="rounded-2xl border border-zinc-200 px-6 py-5 bg-white">
              <p className="text-[14px] text-zinc-500 leading-relaxed">
                Whether you're looking to acquire your first business or exit an existing one, our team is here to guide you every step of the way.
              </p>
            </div>
          </div>
        </div>

        {STATS_BLOCK}
      </div>
    </section>
  );
}