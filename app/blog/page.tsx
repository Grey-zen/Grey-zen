import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata = {
  title: "Journal",
  description:
    "Notes on interior design, materials, finishes and thoughtful spaces.",
};

const posts = [
  {
    tag: "MATERIAL NOTES",
    title: "How texture changes the feeling of a room",
    desc: "A closer look at the role of tactile finishes, light and contrast in shaping an interior.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  },
  {
    tag: "DESIGN PERSPECTIVE",
    title: "A calmer approach to choosing surfaces",
    desc: "Start with use, light and the mood you want to create before narrowing down materials.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    tag: "PROJECT PLANNING",
    title: "Questions to ask before a material order",
    desc: "A practical checklist for dimensions, finishes, quantities and project coordination.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="THE GREY ZEN JOURNAL"
        title="Ideas for living with intention."
        description="Notes and perspectives on interiors, surfaces, materials and the details that make a space."
        image="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85"
      />

      <section className="section section-paper">
        <div className="container article-grid">
          {posts.map((post) => (
            <article className="article-card" key={post.title}>
              <div className="article-image">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  unoptimized
                />
              </div>
              <div className="article-content">
                <p className="eyebrow">{post.tag}</p>
                <h2>{post.title}</h2>
                <p>{post.desc}</p>
                <span className="inline-link">
                  Editorial preview <ArrowUpRight size={15} />
                </span>
              </div>
            </article>
          ))}
        </div>
        <p className="form-disclaimer">
          These are sample editorial previews, not published articles.
        </p>
      </section>
    </>
  );
}
