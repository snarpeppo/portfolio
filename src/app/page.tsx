import { Section } from "@/components/ui/Section";
import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProfileGallery } from "@/components/ui/ProfileGallery";
import { getTechIcon } from "@/lib/tech-icons";
import { profile, projects, profileImages } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* ─── Hero ─── */}
      <Section className="pt-24 md:pt-32">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Left: Text — staggered: pitch first, actions 300ms later */}
          <div className="order-2 md:order-1 md:col-span-7">
            <FadeIn variant="fade-in-up">
              <p className="mb-5 text-meta text-outline">
                {profile.location} &middot; {profile.yearsOfExperience}
              </p>
              <h1 className="text-display text-heading">
                {profile.name.split(" ")[0]}{" "}
                <span className="text-primary">{profile.name.split(" ")[1]}</span>
              </h1>
              <p className="mt-4 text-body-lg text-on-surface-variant">
                {profile.role}
              </p>
              <p className="mt-4 max-w-2xl text-body-lg text-on-surface">
                {profile.tagline}
              </p>
              <p className="mt-3 max-w-2xl text-body text-on-surface-variant">
                {profile.taglineHook}
              </p>
            </FadeIn>

            <FadeIn variant="fade-in-up" delay={300} className="mt-8">
              <div className="flex flex-wrap gap-4">
                <Button variant="primary" href={`mailto:${profile.email}`}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <rect x="1" y="3" width="14" height="10" rx="2" />
                    <path d="M1 4l7 5 7-5" />
                  </svg>
                  Contact Me
                </Button>
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-button-icon inline-flex size-[46px] items-center justify-center"
                  aria-label="GitHub"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-button-icon inline-flex size-[46px] items-center justify-center"
                  aria-label="LinkedIn"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                </a>
                <Button href="/projects">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path d="M2 4l6 4 6-4M2 8l6 4 6-4" />
                  </svg>
                  My Projects
                </Button>
              </div>
            </FadeIn>
          </div>

          {/* Right: Profile Gallery — 150ms after the pitch */}
          <div className="order-1 md:order-2 md:col-span-5 md:justify-self-end md:self-start">
            <FadeIn variant="scale-in" delay={150}>
              <ProfileGallery images={profileImages} />
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* ─── Bio ─── */}
      <Section title="About Me" subtitle="A bit about my journey.">
        {/* Quick Stats Row */}
        <FadeIn>
          <div className="mb-10 grid grid-cols-1 border-y border-outline-variant/60 md:mb-12 md:grid-cols-3">
            <div className="py-5 md:py-6 md:pr-8">
              <p className="text-headline text-heading">{profile.yearsOfExperience.replace("+", "")}<span>+</span></p>
              <p className="mt-1 text-label text-on-surface-variant">Years of Experience</p>
            </div>
            <div className="border-t border-outline-variant/60 py-5 md:border-l md:border-t-0 md:px-8 md:py-6">
              <p className="text-headline text-heading">Enterprise</p>
              <p className="mt-1 text-label text-on-surface-variant">Applications</p>
            </div>
            <div className="border-t border-outline-variant/60 py-5 md:border-l md:border-t-0 md:py-6 md:pl-8">
              <p className="text-headline text-heading">Full Stack</p>
              <p className="mt-1 text-label text-on-surface-variant">Frontend + Backend</p>
            </div>
          </div>
        </FadeIn>

        {/* Bio paragraphs — two 6-column items */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <FadeIn className="flex md:col-span-6" delay={200}>
            <Card tone="panel" className="flex w-full flex-col text-body text-on-surface-variant md:p-8">
              <p className="grow">{profile.bio[0]}</p>
            </Card>
          </FadeIn>
          <FadeIn className="flex md:col-span-6" delay={300}>
            <Card tone="panel" className="flex w-full flex-col text-body text-on-surface-variant md:p-8">
              <p className="grow">{profile.bio[1]}</p>
            </Card>
          </FadeIn>
        </div>

      </Section>

      {/* ─── Skills ─── */}
      <Section
        title="Skills & Tools"
        subtitle="Technologies I work with every day."
      >
        <FadeIn>
          <Card tone="panel" className="md:p-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-0">
              {Object.entries(profile.skills).map(([category, items]) => (
                <div
                  key={category}
                  className="xl:border-l xl:border-outline-variant/60 xl:px-5 xl:first:border-l-0 xl:first:pl-0 xl:last:pr-0"
                >
                  <h3 className="mb-3 text-meta text-outline">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <Chip key={skill} icon={getTechIcon(skill)}>
                        {skill}
                      </Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>
      </Section>

      {/* ─── Experience ─── */}
      <Section
        title="Experience"
        subtitle="Places I've worked and things I've built."
      >
        <div className="space-y-8">
          {profile.experience.map((exp, i) => (
            <FadeIn key={i} delay={i * 100}>
              <Card tone="panel" className="md:p-8">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-4">
                    <h3 className="text-headline text-heading">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-body text-on-surface-variant">
                      {exp.company}
                    </p>
                    <p className="mt-4 text-meta text-outline">
                      {exp.period}
                    </p>
                  </div>
                  <div className="space-y-6 md:col-span-8">
                    {exp.projects.map((project, pIdx) => (
                      <div
                        key={pIdx}
                        className={pIdx > 0 ? "border-t border-outline-variant/60 pt-6" : ""}
                      >
                        {"title" in project && project.title && (
                          <h4 className="mb-3 text-title-sm text-heading">
                            {project.title}
                          </h4>
                        )}
                        <ul className="space-y-4">
                          {project.items.map((item, iIdx) => (
                            <li
                              key={iIdx}
                              className="flex gap-3 text-body text-on-surface-variant"
                            >
                              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-outline" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* ─── Featured Projects ─── */}
      <Section
        title="Featured Projects"
        subtitle="Selected work from my portfolio."
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {projects.slice(0, 4).map((project, i) => (
            <FadeIn key={project.slug} delay={i * 80} className="md:col-span-6">
              <Card padded={false} className="flex h-full flex-col overflow-hidden">
                {project.image && (
                  <div className="relative aspect-video w-full overflow-hidden bg-surface-container-low">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 588px"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <h3 className="min-w-0 text-headline text-heading">
                      {project.title}
                    </h3>
                    <span className="shrink-0 text-meta text-outline">{project.year}</span>
                  </div>
                  <p className="mb-4 flex-1 text-body text-on-surface-variant">
                    {project.description}
                  </p>
                  <div className="border-t border-outline-variant/60 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Chip key={tag} icon={getTechIcon(tag)}>
                          {tag}
                        </Chip>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={320}>
          <div className="mt-8 text-center">
            <Button href="/projects">View All Projects &rarr;</Button>
          </div>
        </FadeIn>
      </Section>

      {/* ─── Education ─── */}
      <Section
        title="Education"
        className="pb-24 md:pb-32"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {profile.education.map((edu, i) => (
            <FadeIn key={i} delay={i * 100} className="md:col-span-6">
              <Card tone="panel" className="h-full md:p-8">
                <h3 className="text-headline text-heading">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-body text-on-surface-variant">{edu.school}</p>
                <p className="mt-4 text-meta text-outline">{edu.period}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
