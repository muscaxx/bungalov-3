import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { formatDate, unsplashUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Gezi Rehberi",
  description:
    "Samsun'da tropikal bir tatil planlarken işinize yarayacak ipuçları ve gezi rehberi yazıları.",
};

export default function BlogPage() {
  return (
    <section className="bg-cream pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-teal">
            Gezi Rehberi
          </span>
          <h1 className="mt-3 font-heading text-4xl font-extrabold text-teal-dark sm:text-5xl">
            İlham Verici Yazılarımız
          </h1>
          <p className="mt-4 text-teal-dark/70">
            Tatilinizi en iyi şekilde planlamanız için Samsun ve bungalov
            tatili üzerine hazırladığımız rehber yazılarımıza göz atın.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={unsplashUrl(post.image, { w: 900 })}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-teal-dark/50">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDate(post.date)}
                </span>
                <h2 className="mt-3 font-heading text-xl font-bold text-teal-dark">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm text-teal-dark/70">{post.excerpt}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-bold text-teal">
                  Devamını Oku
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
