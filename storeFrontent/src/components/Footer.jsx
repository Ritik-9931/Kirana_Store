import React from "react";
import {
  ShoppingBasket,
  MapPin,
  Phone,
  Clock,
  Heart,
  ArrowUp,
  Mail,
} from "lucide-react";
import { SiFacebook, SiInstagram } from "@icons-pack/react-simple-icons";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative mt-16 overflow-hidden bg-[#123c2f] text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-5 lg:px-6">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Brand Section */}
          <div className="lg:col-span-2">

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-emerald-950 shadow-lg">
                <ShoppingBasket size={26} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  Kirana<span className="text-amber-400">Store</span>
                </h2>

                <p className="text-[10px] font-semibold uppercase tracking-[2px] text-emerald-200">
                  Your Everyday Essentials
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-7 text-emerald-100/80">
              Your trusted neighborhood grocery store. We bring
              everyday essentials and quality products closer to
              your home with care, convenience, and trust.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 transition hover:border-amber-400 hover:bg-amber-400 hover:text-emerald-950"
              >
                <SiFacebook size={18} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 transition hover:border-amber-400 hover:bg-amber-400 hover:text-emerald-950"
              >
                <SiInstagram size={18} />
              </a>

              <a
                href="mailto:info@kiranastore.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 transition hover:border-amber-400 hover:bg-amber-400 hover:text-emerald-950"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-amber-400">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-emerald-100/80">
              <li>
                <a
                  href="/home"
                  className="transition hover:pl-1 hover:text-amber-400"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/home"
                  className="transition hover:pl-1 hover:text-amber-400"
                >
                  Our Products
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="transition hover:pl-1 hover:text-amber-400"
                >
                  Contact Us
                </a>
              </li>

              <li>
                <a
                  href="/"
                  className="transition hover:pl-1 hover:text-amber-400"
                >
                  Account
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div id="contact">
            <h3 className="mb-5 text-lg font-bold text-amber-400">
              Get In Touch
            </h3>

            <div className="space-y-4 text-sm text-emerald-100/80">

              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-amber-400"
                />

                <p className="leading-6">
                  Visit our store for your daily grocery essentials.
                  <br />
                  <span className="text-xs text-emerald-200/60">
                    [Add your store address]
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="shrink-0 text-amber-400"
                />
                <span>[Add your contact number]</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock
                  size={18}
                  className="shrink-0 text-amber-400"
                />
                <span>Daily Store Hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/15" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-emerald-100/70">
            © {currentYear}{" "}
            <span className="font-bold text-white">
              KiranaStore
            </span>
            . All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-emerald-100/70">
            Made with
            <Heart
              size={13}
              className="fill-rose-400 text-rose-400"
            />
            for your everyday needs.
          </p>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-amber-400 hover:text-emerald-950"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;