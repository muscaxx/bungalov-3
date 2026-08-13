import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { formatDate, unsplashUrl } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Yazı Bulunamadı" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [unsplashUrl(post.image, { w: 1200 })],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-cream pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-teal transition hover:text-teal-dark"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Gezi Rehberine Dön
        </Link>

        <span className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-teal-dark/50">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          {formatDate(post.date)}
        </span>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-teal-dark sm:text-4xl">
          {post.title}
        </h1>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-lg">
          <Image
            src={unsplashUrl(post.image, { w: 1400 })}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            priority
          />
        </div>

        <div className="prose-none mt-10 space-y-5">
          {post.body.map((paragraph, i) => (
            <p key={i} className="leading-relaxed text-teal-dark/80">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-teal-dark px-8 py-10 text-center dotted-pattern">
          <h2 className="font-heading text-2xl font-bold text-white">
            Tatilinizi Planlamaya Hazır mısınız?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/80">
            Bungalovlarımızı inceleyin ve size en uygun üniteyi hemen keşfedin.
          </p>
          <Link
            href="/odalar"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-teal-dark transition hover:bg-cream"
          >
            Bungalovları Keşfet
          </Link>
        </div>
      </div>
    </article>
  );
}
