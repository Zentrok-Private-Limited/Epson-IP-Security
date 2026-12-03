import Image from "next/image";
import { ArrowRight, CircleCheck, ShieldCheck } from "lucide-react";

const HERO_HIGHLIGHTS = [
  "24/7 Threat Isolation",
  "IPsec & TLS 1.3 Engine",
  "Hardware Shielding",
  "Zero-Day Response",
];

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden border-b border-slate-200 bg-white text-slate-900">
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-700">
            <ShieldCheck className="h-3.5 w-3.5 text-[#003399]" />
            Hardware-Enforced Next-Gen Protection
          </div>

          <h1 className="text-4xl font-light leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Epson IP Security{" "}
            <span className="font-semibold text-[#003399]">
              Advanced Network &amp; Endpoint Defense
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Protect your infrastructure directly from firmware boot up to the
            network layer. Defend your Epson enterprise devices and connected
            assets against ransomware, unauthorized access, and IP-level
            exploits using hardware-verified security.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#plans"
              className="group flex items-center gap-2 bg-[#003399] px-8 py-3.5 font-medium text-white transition-colors hover:bg-[#002570]"
            >
              Get Protected Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="border border-slate-300 bg-white px-8 py-3.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              View Tech Specifications
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6">
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm font-medium text-slate-600"
              >
                <CircleCheck className="h-4 w-4 shrink-0 text-[#003399]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex h-full justify-center lg:justify-end">
          <Image
            src="/lock.jpg"
            alt="Epson IP Security Protection Dashboard"
            width={520}
            height={520}
            priority
            className="object-contain mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  );
}
