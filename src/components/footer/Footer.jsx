"use client";

import Link from "next/link";


export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#244D3F] mt-24">
      <div className="max-w-[1600px] mx-auto px-[245px] py-[80px] flex flex-col items-center">

        
        <h2 className="text-white text-[45px] leading-none font-bold tracking-[-2px]">
          KeenKeeper
        </h2>

        
        <p className="text-[#D7E0DC] text-[14px] text-center leading-[22px] mt-6 max-w-[620px]">
          Your personal shelf of meaningful connections. Browse, tend,
          and nurture the relationships that matter most.
        </p>

        
        <h4 className="text-white text-[20px] font-medium mt-10">
          Social Links
        </h4>

        
        <div className="flex items-center gap-4 mt-5">

          <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center transition-transform hover:scale-105">
            Instagram
          </button>

          <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center transition-transform hover:scale-105">
            Facebook
          </button>

          <button className="w-11 h-11 rounded-full bg-white flex items-center justify-center transition-transform hover:scale-105">
            Twittwer
          </button>

        </div>

        
        <div className="w-full border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">

          
          <p className="text-[#D7E0DC] text-[14px]">
            © {currentYear} KeenKeeper. All rights reserved.
          </p>

          
          <div className="flex items-center gap-10">
            <Link
              href="/privacy"
              className="text-[#D7E0DC] text-[14px] hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-[#D7E0DC] text-[14px] hover:text-white transition-colors"
            >
              Terms of Service
            </Link>

            <Link
              href="/cookies"
              className="text-[#D7E0DC] text-[14px] hover:text-white transition-colors"
            >
              Cookies
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}