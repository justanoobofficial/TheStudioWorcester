import { Heart } from "lucide-react";
import { POSTS, SITE } from "../data/site";
import { InstagramIcon } from "./BrandIcons";
import Reveal from "./Reveal";

export default function SocialFeed() {
  return (
    <section id="journal" className="bg-ivory py-24 lg:py-32 overflow-x-hidden w-full max-w-[100vw] box-border">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end w-auto max-w-full box-border overflow-x-hidden">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.32em] text-clay uppercase">
              <span className="h-px w-10 bg-clay" />
              The journal
            </p>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold text-espresso sm:text-5xl">
              Latest from <em className="text-clay">the floor</em>
            </h2>
          </div>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-linear-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-4 py-3.5 sm:px-6 text-xs sm:text-sm font-semibold tracking-[0.12em] text-white uppercase shadow-lg shadow-pink-500/25 transition-transform hover:-translate-y-0.5 max-w-full w-auto box-border overflow-hidden"
          >
            <InstagramIcon className="h-4 w-4 shrink-0" />
            <span className="min-w-0 truncate">@{SITE.instagramHandle}</span>
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold shrink-0">
              {SITE.followers}
            </span>
          </a>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post, i) => (
            <Reveal key={post.caption.slice(0, 24)} delay={(i % 3) * 110}>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-[1.5rem] border border-sand/60 bg-white shadow-[0_18px_40px_-28px_rgba(37,28,19,0.3)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(37,28,19,0.4)]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.caption}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-espresso/0 opacity-0 transition-all duration-500 group-hover:bg-espresso/35 group-hover:opacity-100">
                    <span className="flex items-center gap-2 rounded-full bg-cream/95 px-4 py-2 text-sm font-semibold text-espresso">
                      <Heart className="h-4 w-4 text-clay" fill="currentColor" />
                      {post.likes}
                    </span>
                  </div>
                  <span className="absolute top-4 left-4 rounded-full bg-cream/90 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-clay uppercase backdrop-blur-sm">
                    {post.tag}
                  </span>
                </div>
                <div className="p-6">
                  <p className="line-clamp-3 text-[14px] leading-relaxed text-cocoa">
                    {post.caption}
                  </p>
                  <p className="mt-4 flex items-center justify-between border-t border-sand/60 pt-4 text-xs text-taupe">
                    <span className="flex items-center gap-1.5 font-medium">
                      <InstagramIcon className="h-3.5 w-3.5" />
                      @{SITE.instagramHandle}
                    </span>
                    <span>{post.time}</span>
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-12 text-center">
          <p className="text-[15px] text-cocoa">
            Follow along for colour reveals, offers and behind-the-scenes —{" "}
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-clay underline-offset-4 hover:underline"
            >
              @{SITE.instagramHandle}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
