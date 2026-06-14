import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, Calendar } from "lucide-react";

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.blog.get(id!);
        setPost(data);
      } catch (err) {
        console.error("Failed to load blog post:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="max-w-[800px] mx-auto px-6 py-24">
        <Skeleton className="h-8 w-64 mb-4" />
        <Skeleton className="h-4 w-96 mb-8" />
        <Skeleton className="h-[400px] w-full rounded-2xl mb-8" />
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-[800px] mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl text-[#1A1A1A] mb-4">Post not found</h1>
        <Link to="/blog" className="text-[#C8A96A] hover:underline">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-end bg-[#0F2F2A]">
        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
        )}
        <div className="relative z-10 max-w-[800px] mx-auto px-6 pb-16 w-full">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1 text-white/70 hover:text-white text-sm mb-4 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-medium bg-white/20 text-white mb-3">
            {post.category}
          </span>
          <h1 className="font-display text-3xl md:text-[42px] text-white leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-white/60 text-sm">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" /> {formatDate(post.date)}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-[#F5F1E8]">
        <div className="max-w-[800px] mx-auto px-6">
          {post.excerpt && (
            <p className="text-lg text-[#1A1A1A]/70 font-body mb-8 leading-relaxed">
              {post.excerpt}
            </p>
          )}
          <div
            className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-[#1A1A1A] prose-p:text-[#1A1A1A]/70 prose-p:font-body prose-a:text-[#C8A96A] prose-img:rounded-xl prose-blockquote:border-[#C8A96A] prose-blockquote:text-[#1A1A1A]/60 prose-li:text-[#1A1A1A]/70 prose-strong:text-[#1A1A1A] prose-code:text-[#C8A96A]"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </section>
    </div>
  );
}
