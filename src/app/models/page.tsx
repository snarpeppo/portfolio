import { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { FadeIn } from "@/components/ui/FadeIn";
import { StlCardViewer } from "@/components/models/StlCardViewer";
import { getTechIcon } from "@/lib/tech-icons";
import { models3d } from "@/lib/content";

export const metadata: Metadata = {
  title: "3D Models",
  description:
    "A gallery of 3D models I've designed — from functional prints to artistic pieces.",
};

export default function ModelsPage() {
  // Group models by category
  const categories = [...new Set(models3d.map((m) => m.category))];

  return (
    <Section
      title="3D Models"
      subtitle="Things I've designed and printed — drag to rotate, download the STL."
    >
      <h1 className="sr-only">3D Models</h1>
      {categories.map((category) => (
        <div key={category} className="mb-12 last:mb-0">
          <h3 className="mb-5 text-meta text-outline">
            {category}
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
            {models3d
              .filter((m) => m.category === category)
              .map((model, i) => (
                <FadeIn key={model.id} delay={i * 80} className="md:col-span-4">
                  <Card className="flex h-full flex-col">
                    <StlCardViewer stlUrl={model.stlUrl} title={model.title} />

                    <h4 className="mb-1 text-headline text-heading">
                      {model.title}
                    </h4>
                    <p className="mb-3 flex-1 text-body text-on-surface-variant line-clamp-2">
                      {model.description}
                    </p>

                    <div className="border-t border-outline-variant/60 pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-2">
                          {model.tags.map((tag) => (
                            <Chip key={tag} icon={getTechIcon(tag)}>
                              {tag}
                            </Chip>
                          ))}
                        </div>
                        {model.stlUrl && (
                          <a
                            href={model.stlUrl}
                            download
                            className="neo-button inline-flex items-center gap-1.5 px-3 py-1.5"
                            aria-label={`Download STL file for ${model.title}`}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                              <polyline points="7 10 12 15 17 10" />
                              <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            STL
                          </a>
                        )}
                      </div>
                    </div>
                  </Card>
                </FadeIn>
              ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
