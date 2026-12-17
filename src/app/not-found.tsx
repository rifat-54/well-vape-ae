import Link from "next/link";
import { Home } from "lucide-react";
import GoBackButton from "@/components/public/not found/go-back-button";


export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#121212] px-4">
      <div className="w-full max-w-lg text-center">
        <h1 className="text-8xl font-black tracking-tighter text-[#E6791E] sm:text-9xl">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
          Page Not Found
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-400 sm:text-base">
          Sorry, the page you are looking for doesn&apos;t exist or may have been
          moved. Let&apos;s get you back on track.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E6791E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C65E0A]"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <GoBackButton />
        </div>

        <p className="mt-12 text-sm font-medium text-gray-500">
          Well <span className="text-[#E6791E]">Vape</span>
        </p>
      </div>
    </main>
  );
}