import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getBlogPosts } from "@/data/store";
import { Skeleton } from "@/components/ui/skeleton";

const categoryColors: Record<string, string> = {
  Strategy: "bg-[#C8A96A]/15 text-[#8B6F3E]",
  Content: "bg-[#A6788C]/15 text-[#8F5E74]",
  "Social Media": "bg-[#0F2F2A]/10 text-[#0F2F2A]",
  SEO: "bg-[#2D6A4F]/15 text-[#2D6A4F]",
  Branding: "bg-[#D4A373]/15 text-[#A67C52]",
  Email: "bg-[#C8A96A]/15 text-[#8B6F3E]",
};

export default function Blog() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await getBlogPosts();
        setPosts(data.filter((p: any) => p.status === "Published"));
        setLoading(false);
      } catch (err) {
        console.error("Failed to load blog posts:", err);
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-[#0F2F2A]">
        <div className="text-center px-6">
          <h1 className="font-display text-5xl md:text-[48px] text-white mb-4">
            Insights & Resources
          </h1>
          <p className="text-white/70 text-lg max-w-[600px] mx-auto font-body">
            Expert tips, strategies, and stories to fuel your brand&apos;s
            growth.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-[#F5F1E8]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              <>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-[350px] w-full rounded-2xl" />
                ))}
              </>
            ) : (
              posts.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.id}`}
                  className="block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer"
                >
                  <div className="overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[11px] font-medium mb-3 ${
                        categoryColors[post.category] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {post.category}
                    </span>
                    <h2 className="font-display text-xl text-[#1A1A1A] mb-2 line-clamp-2 group-hover:text-[#C8A96A] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-[#1A1A1A]/60 text-sm font-body mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <p className="text-[#999] text-xs font-body">
                      {formatDate(post.date)}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <h2 className="font-display text-[28px] text-[#1A1A1A] mb-4">
            Stay in the Loop
          </h2>
          <p className="text-[#1A1A1A]/60 text-sm font-body mb-6">
            Subscribe to get the latest insights delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 h-11 px-4 rounded-[10px] border-[1.5px] border-black/12 text-sm font-body focus:border-[#C8A96A] focus:ring-[3px] focus:ring-[#C8A96A]/15 outline-none transition-all"
            />
            <button className="h-11 px-6 bg-[#0F2F2A] text-white text-sm font-medium rounded-[10px] hover:bg-[#1A4A40] transition-colors font-body">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
