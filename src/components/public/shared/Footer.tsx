import Link from "next/link";

import {
  MapPin,
  Clock,
  ShoppingCart,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import {
  SiInstagram,
  SiFacebook,
  SiYoutube,
} from "react-icons/si";

const STORE_URL = "https://wellvapeuae.com/";

const WHATSAPP_URL = "https://wa.me/971525075332";

const footerLinks = [
  { name: "Privacy Policy", href: `${STORE_URL}privacy-policy/` },
  { name: "Terms & Conditions", href: `${STORE_URL}terms-and-conditions/` },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B0F17] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.1fr_1.2fr] lg:gap-8">

          {/* Brand Information */}
          <div className="flex flex-col">

            <Link href="/" className="mb-4 inline-flex w-fit items-center gap-2">

              {/* Brand Mark */}
              <span className="flex size-9 items-center justify-center rounded-lg bg-[#E6791E] text-sm font-black text-white">
                WV
              </span>

              <span className="text-xl font-extrabold tracking-tight">
                Well <span className="text-[#E6791E]">Vape</span>
              </span>

            </Link>

            <p className="max-w-[280px] text-sm leading-6 text-gray-400">
              Your local vape store in Ajman, UAE. Offering authentic
              vape products, trusted brands and reliable service.
            </p>

          </div>

          {/* Store Location */}
          <div className="border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0 lg:border-l lg:border-white/15 lg:pl-7">

            <div className="flex items-start gap-3">

              <MapPin className="mt-1 size-5 shrink-0 text-[#E6791E]" />

              <div>
                <h3 className="text-sm font-bold">
                  Store Location
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-400">
                  Ajman, United Arab Emirates
                </p>
              </div>

            </div>

            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-fit items-center gap-3 transition-colors hover:text-[#E6791E]"
            >
              <MessageCircle className="size-5 shrink-0 text-[#E6791E]" />

              <div>
                <p className="text-sm font-bold">
                  WhatsApp
                </p>

                <p className="mt-1 text-sm text-gray-400">
                  +971 52 507 5332
                </p>
              </div>
            </a>

          </div>

          {/* Store Hours */}
          <div className="border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0 lg:border-l lg:border-white/15 lg:pl-7">

            <div className="flex items-start gap-3">

              <Clock className="mt-1 size-5 shrink-0 text-[#E6791E]" />

              <div>
                <h3 className="text-sm font-bold">
                  Store Hours
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-400">
                  Sat – Thu: 10:00 AM – 10:00 PM
                  <br />
                  Friday: 4:00 PM – 10:00 PM
                </p>
              </div>

            </div>

          </div>

          {/* Online Store */}
          <div className="border-t border-white/10 pt-6 sm:col-span-2 sm:border-t-0 sm:pt-0 lg:col-span-1 lg:border-l lg:border-white/15 lg:pl-7">

            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 transition-colors hover:text-[#E6791E]"
            >

              <ShoppingCart className="mt-1 size-5 shrink-0 text-[#E6791E]" />

              <div>
                <h3 className="text-sm font-bold">
                  Visit Our Online Store
                </h3>

                <p className="mt-1 flex items-center gap-1 text-sm text-gray-400">
                  wellvapeuae.com
                  <ArrowUpRight className="size-3" />
                </p>
              </div>

            </a>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-4">

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="transition-colors hover:text-[#E6791E]"
              >
                <MessageCircle className="size-5" />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-[#E6791E]"
              >
                <SiInstagram className="size-5" />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-colors hover:text-[#E6791E]"
              >
                <SiFacebook className="size-5" />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="transition-colors hover:text-[#E6791E]"
              >
                <SiYoutube className="size-5" />
              </a>

            </div>

          </div>

        </div>

        {/* Copyright and Legal Links */}
        <div className="mt-9 flex flex-col gap-4 border-t border-white/15 pt-5 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} Well Vape. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">

            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#E6791E]"
              >
                {link.name}
              </a>
            ))}

            <span className="text-gray-500">
              Age Restriction (18+)
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
}