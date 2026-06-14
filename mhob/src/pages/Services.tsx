import { useState, useEffect } from "react";
import {
  Compass,
  Share2,
  PenTool,
  BarChart3,
  TrendingUp,
  Mail,
  Check,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getServices } from "@/data/store";
import { Skeleton } from "@/components/ui/skeleton";

const iconMap: Record<
  string,
  React.ComponentType<{ size?: number; color?: string; className?: string }>
> = {
  Compass,
  Share2,
  PenTool,
  BarChart3,
  TrendingUp,
  Mail,
};

export default function Services() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const data = await getServices();
        setServices(data.filter((s: any) => s.status === "Active"));
        setLoading(false);
      } catch (err) {
        console.error("Failed to load services:", err);
        setLoading(false);
      }
    };
    loadServices();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center bg-[#F5F1E8]">
        <div className="text-center px-6">
          <h1 className="font-display text-5xl md:text-[48px] text-[#1A1A1A] mb-4">
            Our Services
          </h1>
          <p className="text-[#1A1A1A]/70 text-lg max-w-[600px] mx-auto font-body">
            Comprehensive digital marketing solutions tailored to your
            brand&apos;s unique needs.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-[900px] mx-auto px-6 space-y-12">
          {loading ? (
            <>
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[300px] w-full" />
              ))}
            </>
          ) : (
            services.map((service) => {
              const IconComp = iconMap[service.icon] || Compass;
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl p-10 md:p-12 shadow-md border border-black/[0.06]"
                >
                  <IconComp size={48} color="#C8A96A" className="mb-5" />
                  <h2 className="font-display text-[28px] text-[#1A1A1A] mb-4">
                    {service.name}
                  </h2>
                  <p className="text-[#1A1A1A]/70 text-base leading-relaxed font-body mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-sm text-[#1A1A1A]/80 font-body"
                      >
                        <Check size={18} color="#2D6A4F" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to="/contact"
                      className="px-6 py-3 bg-[#0F2F2A] text-white text-sm font-medium rounded-[10px] hover:bg-[#1A4A40] transition-colors"
                    >
                      Inquire About This Service
                    </Link>
                    <span className="text-sm text-[#A6788C] font-body">
                      {service.pricingNote}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0F2F2A]">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h2 className="font-display text-3xl text-white mb-6">
            Not Sure What You Need?
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center px-6 py-3 bg-[#C8A96A] text-[#0F2F2A] text-sm font-medium rounded-[10px] hover:bg-[#D4B87A] transition-colors"
          >
            Book a Free Discovery Call
          </Link>
        </div>
      </section>
    </div>
  );
}
