import {
  Activity,
  ChartColumn,
  Clock,
  Cloud,
  Cpu,
  Database,
  Disc,
  FileCheck,
  Gauge,
  Globe,
  House,
  Key,
  Layers,
  LayoutDashboard,
  Lock,
  Monitor,
  Network,
  Radio,
  RefreshCw,
  Shield,
  Terminal,
  TriangleAlert,
  Usb,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { EPSON_FEATURES, type FeatureItem } from "@/data/epsonSecurityData";

const ICON_MAP: Record<FeatureItem["icon"], LucideIcon> = {
  Cpu,
  Lock,
  Shield,
  TriangleAlert,
  Globe,
  Key,
  RefreshCw,
  Terminal,
  Monitor,
  Activity,
  Zap,
  FileCheck,
  Network,
  Radio,
  Layers,
  Disc,
  Cloud,
  Gauge,
  LayoutDashboard,
  Database,
  House,
  Usb,
  ChartColumn,
  Clock,
};

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-b border-slate-200 bg-slate-50 py-20 text-slate-900"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-3xl border-l-4 border-[#003399] pl-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#003399]">
            Technical Capabilities
          </h2>
          <p className="mt-2 text-3xl font-light text-slate-900 sm:text-4xl">
            Epson IP Security –{" "}
            <span className="font-semibold">Key Features Explained</span>
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
          {EPSON_FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <div
                key={feature.title}
                className="bg-white p-6 transition-colors duration-200 hover:bg-slate-50/80"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-200 bg-slate-100 text-slate-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-3 pl-14 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
