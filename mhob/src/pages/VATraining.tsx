import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Monitor,
  MessageCircle,
  Share2,
  PenTool,
  Rocket,
} from "lucide-react";
import { getContent } from "@/data/store";
import { Skeleton } from "@/components/ui/skeleton";

const learnIcons: Record<string, React.ComponentType<any>> = {
  BookOpen, Monitor, MessageCircle, Share2, PenTool, Rocket,
};

export default function VATraining() {
  const [training, setTraining] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const content = await getContent();
        setTraining(content?.training);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load training data:", err);
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center bg-gradient-to-br from-[#A6788C] to-[#8F5E74]">
        <div className="text-center px-6">
          <h1 className="font-display text-5xl md:text-[48px] text-white mb-4">
            VA Training Program
          </h1>
          <p className="text-white/80 text-lg max-w-[600px] mx-auto font-body">
            Launch and grow your virtual assistant career with expert-led
            training.
          </p>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-24 bg-[#F5F1E8]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-[#C8A96A] text-xs font-medium tracking-[3px] uppercase mb-4 font-body">
                Program Overview
              </p>
              {loading ? (
                <>
                  <Skeleton className="h-12 w-3/4 mb-6" />
                  <Skeleton className="h-20 w-full mb-8" />
                  <Skeleton className="h-10 w-32" />
                </>
              ) : (
                <>
                  <h2 className="font-display text-4xl text-[#1A1A1A] mb-6">
                    {training?.title || "VA Training Program"}
                  </h2>
                  <p className="text-[#1A1A1A]/70 text-base leading-relaxed font-body mb-8">
                    {training?.description || "Loading..."}
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center px-6 py-3 bg-[#C8A96A] text-[#0F2F2A] text-sm font-medium rounded-[10px] hover:bg-[#D4B87A] transition-colors"
                  >
                    {training?.ctaText || "Enroll Now"}
                  </Link>
                </>
              )}
            </div>

            <div className="space-y-4">
              {loading ? (
                <>
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-[100px] w-full" />
                  ))}
                </>
              ) : (
                training?.modules?.map((module: any, i: number) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-6 flex items-start gap-4 shadow-sm border border-black/[0.06]"
                  >
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#A6788C] text-white flex items-center justify-center text-sm font-medium">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-[#1A1A1A] mb-1">
                        {module.title}
                      </h3>
                      <p className="text-[#1A1A1A]/60 text-sm font-body">
                        {module.description}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      {training?.learnItems && training.learnItems.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-[1280px] mx-auto px-6">
            <h2 className="font-display text-4xl text-[#1A1A1A] text-center mb-12">
              What You&apos;ll Learn
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {training.learnItems.map((item, i) => {
                const Icon = learnIcons[item.icon] || BookOpen;
                return (
                  <div key={i} className="text-center p-6">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#A6788C]/10 mb-4">
                      <Icon size={28} color="#A6788C" />
                    </div>
                    <h3 className="font-display text-lg text-[#1A1A1A] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[#1A1A1A]/60 text-sm font-body">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
