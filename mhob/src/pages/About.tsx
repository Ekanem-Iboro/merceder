import { useState, useEffect } from "react";
import { Lightbulb, Heart, Target } from "lucide-react";
import { getContent } from "@/data/store";
import { Skeleton } from "@/components/ui/skeleton";

export default function About() {
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const data = await getContent();
        setContent(data?.about);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load about content:", err);
        setLoading(false);
      }
    };
    loadContent();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center bg-[#0F2F2A]">
        <div className="text-center px-6">
          <h1 className="font-display text-5xl md:text-[48px] text-white mb-4">
            Our Story
          </h1>
          <p className="text-white/70 text-lg max-w-[600px] mx-auto font-body">
            Founded with a vision to empower brands through strategic digital
            excellence.
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-24 bg-[#F5F1E8]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {loading ? (
              <>
                <Skeleton className="h-[500px] w-full rounded-3xl" />
                <div className="space-y-4">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-10 w-3/4" />
                  <Skeleton className="h-5 w-1/2" />
                  <Skeleton className="h-32 w-full" />
                  <Skeleton className="h-10 w-40" />
                </div>
              </>
            ) : (
              <>
                <div>
                  <img
                    src="/images/founder-portrait.jpg"
                    alt={content?.founderName || "Founder"}
                    className="rounded-3xl w-full aspect-[3/4] object-cover"
                  />
                </div>
                <div>
                  <p className="text-[#C8A96A] text-xs font-medium tracking-[3px] uppercase mb-4 font-body">
                    The Founder
                  </p>
                  <h2 className="font-display text-4xl text-[#1A1A1A] mb-2">
                    {content?.founderName || "Founder Name"}
                  </h2>
                  <p className="text-[#A6788C] text-base mb-6 font-body">
                    {content?.founderTitle || "Title"}
                  </p>
                  <div className="text-[#1A1A1A]/80 text-base leading-relaxed font-body mb-8 space-y-4">
                    {content?.founderBio
                      ?.split("\n\n")
                      .map((paragraph: string, i: number) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {content?.skills?.map((skill: string) => (
                      <span
                        key={skill}
                        className="bg-white rounded-full px-4 py-2 text-sm border border-black/[0.06] text-[#1A1A1A] font-body"
                        className="bg-white rounded-full px-4 py-2 text-sm border border-black/[0.06] text-[#1A1A1A] font-body"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-6">
            <h2 className="font-display text-4xl text-[#1A1A1A] mb-4">
              Our Vision
            </h2>
            {loading ? (
              <Skeleton className="h-12 w-full max-w-2xl mx-auto" />
            ) : (
              <p className="text-[#1A1A1A]/70 max-w-[700px] mx-auto font-body leading-relaxed">
                {content?.vision || "Building brands that matter."}
              </p>
            )}
          </div>

          {content?.values && content.values.length > 0 && (
            <>
              <h3 className="font-display text-2xl text-[#1A1A1A] text-center mb-10 mt-16">
                Our Core Values
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {content.values.map((v, i) => {
                  const icons = [Lightbulb, Heart, Target];
                  const Icon = icons[i % icons.length];
                  return (
                    <div key={i} className="text-center p-8">
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#C8A96A]/10 mb-5">
                        <Icon size={28} color="#C8A96A" />
                      </div>
                      <h4 className="font-display text-xl text-[#1A1A1A] mb-3">
                        {v.title}
                      </h4>
                      <p className="text-[#1A1A1A]/70 text-sm leading-relaxed font-body">
                        {v.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
