
import Link from "next/link";
import Image from "next/image";

import {
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";

import {
  SiInstagram,
  SiFacebook,
  SiYoutube,
} from "react-icons/si";

const WHATSAPP_URL = "https://wa.me/971525075332";

const footerLinks = [
  {
    name: "Privacy Policy",
    href: "https://wellvapeuae.com/privacy-policy/",
  },
  {
    name: "Terms & Conditions",
    href: "https://wellvapeuae.com/terms-and-conditions/",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B0F17] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-10 lg:py-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">

          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="mb-4 inline-flex w-fit">
              <Image
                src="/images/well-vape-logo.webp"
                alt="Well Vape Logo"
                width={155}
                height={45}
                priority
                className="h-auto w-[130px] sm:w-[150px]"
              />
            </Link>

            <p className="max-w-[300px] text-sm leading-7 text-gray-400">
              Your local vape store in Ajman, UAE. Offering authentic
              vape products, trusted brands and reliable service.
            </p>
          </div>

          {/* Column 2: Store Location */}
          <div className="border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0 lg:border-l lg:border-white/10 lg:pl-10">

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

          {/* Column 3: Store Hours & Social Media */}
          <div className="border-t border-white/10 pt-6 sm:col-span-2 sm:border-t-0 sm:pt-0 lg:col-span-1 lg:border-l lg:border-white/10 lg:pl-10">

            {/* Store Hours */}
            <div className="flex items-start gap-3">
              <Clock className="mt-1 size-5 shrink-0 text-[#E6791E]" />

              <div>
                <h3 className="text-sm font-bold">
                  Store Hours
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-400">
                  Open 24 Hours
                  <br />
                  7 Days a Week
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-4">

              <a
                href="https://www.instagram.com/wellvapeuae"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-[#E6791E]"
              >
                <SiInstagram className="size-5" />
              </a>

              <a
                href="https://www.facebook.com/wellvapeuae"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-colors hover:text-[#E6791E]"
              >
                <SiFacebook className="size-5" />
              </a>

              <a
                href="https://www.youtube.com/@wellvapeuae"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="transition-colors hover:text-[#E6791E]"
              >
                <SiYoutube className="size-5" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="transition-colors hover:text-[#E6791E]"
              >
                <MessageCircle className="size-5" />
              </a>

            </div>

          </div>

        </div>

        {/* Copyright & Legal Links */}
        <div className="mt-9 flex flex-col gap-4 border-t border-white/10 pt-5 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Well Vape. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">

            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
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