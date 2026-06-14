import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [portfolioItems, setPortfolioItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.portfolio
      .list()
      .then((data) => {
        setPortfolioItems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch portfolio:", err);
        setLoading(false);
      });
  }, []);

  const filters = [
    "All",
    ...new Set(portfolioItems.map((p) => p.service)),
  ];

  const filtered =
    activeFilter === "All"
      ? portfolioItems
      : portfolioItems.filter((p) =>
          p.service.toLowerCase().includes(activeFilter.toLowerCase()),
        );

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center bg-[#F5F1E8]">
        <div className="text-center px-6">
          <h1 className="font-display text-5xl md:text-[48px] text-[#1A1A1A] mb-4">
            Our Portfolio
          </h1>
          <p className="text-[#1A1A1A]/70 text-lg max-w-[600px] mx-auto font-body">
            A showcase of brands we&apos;ve transformed and results we&apos;ve
            delivered.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-body transition-colors ${
                  activeFilter === f
                    ? "bg-[#0F2F2A] text-white"
                    : "bg-[#F5F1E8] text-[#1A1A1A] hover:bg-[#0F2F2A]/10"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-[4/3] rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <div
                    key={item.id}
                    className="group relative rounded-2xl overflow-hidden cursor-pointer"
                  >
                    {item.image ? (
                      <img
                        src={
                          item.image.startsWith("http")
                            ? item.image
                            : `http://localhost:3001${item.image}`
                        }
                        alt={item.client}
                        className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          const img = e.target as HTMLImageElement;
                          img.src =
                            'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23E5E7EB" width="400" height="300"/%3E%3C/svg%3E';
                        }}
                      />
                    ) : (
                      <div className="w-full aspect-[4/3] bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-400">No image</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-[#0F2F2A]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-6">
                      <h3 className="font-display text-xl text-white mb-1">
                        {item.client}
                      </h3>
                      <p className="text-[#C8A96A] text-sm font-body mb-2">
                        {item.service}
                      </p>
                      <p className="text-white/70 text-sm font-body">
                        {item.result}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12 text-gray-500">
                  No portfolio items found for this filter
                </div>
              )}
            </div>
          )}
        </div>
      </section>


    </div>
  );
}
