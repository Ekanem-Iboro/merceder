import { useState, useEffect } from "react";
import { getContent } from "@/data/store";
import { Skeleton } from "@/components/ui/skeleton";

export default function BrandEcosystem() {
  const [ecosystem, setEcosystem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const data = await getContent();
        setEcosystem(data?.ecosystem);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load ecosystem data:", err);
        setLoading(false);
      }
    };
    loadContent();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center bg-[#0F2F2A]">
        <div className="text-center px-6">
          <h1 className="font-display text-5xl md:text-[48px] text-white mb-4">
            Our Brand Ecosystem
          </h1>
          <p className="text-white/70 text-lg max-w-[600px] mx-auto font-body">
            A family of brands working together to deliver exceptional value.
          </p>
        </div>
      </section>

      {/* Brand Cards */}
      <section className="py-24 bg-[#F5F1E8]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {loading ? (
              <>
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-[250px] w-full" />
                ))}
              </>
            ) : (
              ecosystem?.brands?.map((brand: any, i: number) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-10 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-400 border border-black/[0.06]"
                >
                  <h2 className="font-display text-[28px] text-[#0F2F2A] mb-2">
                    {brand.name}
                  </h2>
                  <p className="text-[#A6788C] text-base italic font-body mb-4">
                    {brand.tagline}
                  </p>
                  <p className="text-[#1A1A1A]/70 text-base leading-relaxed font-body mb-6">
                    {brand.description}
                  </p>
                  <span className="text-[#C8A96A] text-sm font-medium hover:underline cursor-pointer">
                    Learn More →
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
