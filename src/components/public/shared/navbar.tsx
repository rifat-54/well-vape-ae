"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, ShoppingCart, ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet"

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Our Store", href: "#store" },
  { name: "Products", href: "#products" },
  { name: "Vaping Info", href: "#vaping-info" },
]

const STORE_URL = "https://wellvapeuae.com/"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#111111]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/images/well-vape-logo.webp"
            alt="Well Vape Logo"
            width={155}
            height={45}
            priority
            className="h-auto w-[125px] sm:w-[150px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              className={`relative py-2 text-sm font-semibold transition-colors hover:text-[#E6791E] ${
                index === 0
                  ? "text-[#E6791E] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#E6791E]"
                  : "text-gray-200"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button
            asChild
            className="h-10 rounded-lg bg-[#E6791E] px-5 font-semibold text-white hover:bg-[#E06F0C]"
          >
            <a href={STORE_URL} rel="noopener noreferrer">
              <ShoppingCart className="mr-2 size-4" />
              Visit Our Online Store
              <ArrowUpRight className="ml-2 size-4" />
            </a>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>

          <SheetContent
            side="right"
             className="w-[280px] border-white/10 bg-[#111111] text-white sm:w-[350px] [&>button]:text-black"
          >
            <SheetTitle className="mt-4 mb-8 ml-4 text-left">
              <Image
                src="/images/well-vape-logo.webp"
                alt="Well Vape Logo"
                width={155}
                height={45}
                priority
                className="h-auto w-[145px]"
              />
            </SheetTitle>

            <nav className="flex flex-col gap-2">
              {navigation.map((item) => (
                <SheetClose asChild key={item.name}>
                  <Link
                    href={item.href}
                    className="rounded-lg px-4 py-3 text-sm font-medium text-gray-200 transition-colors hover:bg-[#E6791E]/10 hover:text-[#E6791E]"
                  >
                    {item.name}
                  </Link>
                </SheetClose>
              ))}
            </nav>

            <div className="mx-4 mt-8">
              <Button
                asChild
                className="w-full bg-[#E6791E] text-white hover:bg-[#E06F0C]"
              >
                <a href={STORE_URL} rel="noopener noreferrer">
                  <ShoppingCart className="mr-2 size-4" />
                  Visit Online Store
                  <ArrowUpRight className="ml-2 size-4" />
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
