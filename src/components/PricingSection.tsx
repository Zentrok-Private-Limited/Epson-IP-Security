import { Check, ShieldAlert, ShieldCheck } from "lucide-react";
import { EPSON_PRICING_TIERS } from "@/data/epsonSecurityData";

export function PricingSection() {
  return (
    <section id="plans" className="bg-white py-24 text-slate-900">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#003399]">
            Licensing Models
          </h2>
          <p className="mt-2 text-3xl font-light text-slate-900 sm:text-4xl">
            Commercial Procurement{" "}
            <span className="font-semibold">Configurations</span>
          </p>
          <p className="mt-4 text-sm text-slate-500">
            Select an official enterprise license tier to secure your Epson IP
            and endpoint infrastructure long-term.
          </p>
        </div>

        <div className="grid items-stretch gap-8 md:grid-cols-3">
          {EPSON_PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col justify-between border bg-white p-8 transition-shadow duration-300 hover:shadow-md ${
                tier.recommended
                  ? "border-[#003399] shadow-sm ring-1 ring-[#003399]/30"
                  : "border-slate-200"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-[18px] w-[18px] shrink-0 text-[#003399]" />
                    <h3 className="text-md font-bold tracking-tight text-slate-900">
                      {tier.name}
                    </h3>
                  </div>
                  {tier.recommended && (
                    <span className="border border-[#003399]/20 bg-[#003399]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#003399]">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline text-slate-900">
                  <span className="mr-0.5 text-sm font-medium text-slate-400">
                    US
                  </span>
                  <span className="text-4xl font-light tracking-tight">$</span>
                  <span className="text-4xl font-bold tracking-tight">
                    {tier.price}
                  </span>
                </div>

                <p className="mt-1 font-mono text-xs text-slate-500">
                  {tier.subtext}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-6 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {tier.moduleHeader}
                </div>

                <ul className="mt-4 space-y-3">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-600"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#003399]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`mt-8 w-full py-3.5 text-center text-xs font-semibold uppercase tracking-wide transition-colors ${
                  tier.recommended
                    ? "bg-[#003399] text-white hover:bg-[#002570]"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Configure Procurement
              </button>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-4xl border-t border-slate-200 pt-8">
          <p className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-500">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>
              Regulatory Notice: This platform acts exclusively as an independent
              distribution channel delivering authentic security license systems
              for Epson IP Security suites. Brand names, technical titles,
              logos, and associated device properties are owned strictly by
              Seiko Epson Corporation.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
