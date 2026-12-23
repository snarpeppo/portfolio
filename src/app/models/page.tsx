import type { Metadata } from "next";
import { Band } from "@/components/ui/Band";
import { Button } from "@/components/ui/Button";
import { StlCardViewer } from "@/components/models/StlCardViewer";
import type { StlDrawingKind } from "@/components/models/StlDrawing";
import { cssVars, pad2 } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { models3d, profile } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "3D Models",
  description:
    "3D models by Gabriele Battistata: a Coffee Capsule Dispenser and a 1/18 Burago Model Display, documented as print job sheets.",
  path: "/models",
});

const DRAWING_BY_MODEL: Record<string, StlDrawingKind> = {
  "coffe-dispenser": "dispenser",
  "burago-skadis-display": "burago",
};

const categories = [...new Set(models3d.map((model) => model.category))];
const toolList = [...new Set(models3d.map((model) => model.tools).filter(Boolean))];
const materialList = [
  ...new Set(models3d.map((model) => model.filament).filter(Boolean)),
];
const toolsLabel = toolList.join(" · ") || "Fusion 360";
const materialsLabel = materialList.join(" · ") || "PLA";
const toolsAndMaterials = `${toolsLabel} · ${materialsLabel}`;

export default function ModelsPage() {
  return (
    <>
      {/* ─── Page head ─── */}
      <div className="meta-band">
        <div className="container meta-band-inner">
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 60 })}
          >
            <span className="meta-key">[Fabrication log]</span>{" "}
            <span className="meta-val">{pad2(models3d.length)} Models</span>
          </p>
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 110 })}
          >
            <span className="meta-key">[Tools]</span>{" "}
            <span className="meta-val">{toolsAndMaterials}</span>
          </p>
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 160 })}
          >
            <span className="meta-key">[Files]</span>{" "}
            <span className="meta-val">
              {pad2(models3d.length)} STL downloads
            </span>
          </p>
        </div>
      </div>

      <div className="container page-head">
        <div className="page-title-row">
          <h1
            className="page-title"
            id="page-title"
            data-load="rise"
            style={cssVars({ "--d": 120 })}
          >
            3D Models
          </h1>
          <p
            className="page-count"
            aria-hidden="true"
            data-load="rise"
            style={cssVars({ "--d": 200 })}
          >
            ({pad2(models3d.length)})
          </p>
        </div>
        <p
          className="page-sub body-lg"
          data-load="rise"
          style={cssVars({ "--d": 240 })}
        >
          Functional parts designed in {toolsLabel} and printed in{" "}
          {materialsLabel} — documented like print job sheets.
        </p>
      </div>

      {/* ─── Category bands + print job sheets ─── */}
      {categories.map((category) => {
        const items = models3d.filter((model) => model.category === category);
        const headingId = `cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        const firstJobNo = pad2(models3d.indexOf(items[0]) + 1);

        return (
          <Band
            key={category}
            className="cat-band"
            headingId={headingId}
            title={
              <>
                {category}{" "}
                <span className="cat-count">— {pad2(items.length)}</span>
              </>
            }
            meta={`[Print job ${firstJobNo}]`}
          >
            <div className="container">
              {items.map((model) => {
                const jobNumber = models3d.indexOf(model) + 1;
                const catNo = pad2(jobNumber);
                const jobReveal = {
                  "data-reveal": "rise",
                  "data-reveal-group": `job-${jobNumber}`,
                  "data-reveal-delay": "100",
                } as const;
                const titleId = `model-${model.id}`;

                return (
                  <article
                    key={model.id}
                    className="job"
                    aria-labelledby={titleId}
                  >
                    <StlCardViewer
                      stlUrl={model.stlUrl}
                      title={model.title}
                      catalog={`CAT. ${catNo}`}
                      drawing={DRAWING_BY_MODEL[model.id] ?? "dispenser"}
                    />

                    <div className="job-spec">
                      <p className="job-code" {...jobReveal}>
                        <span className="job-code-tag">CAT. {catNo}</span> —
                        Print job sheet
                      </p>
                      <h3 className="job-title" id={titleId} {...jobReveal}>
                        {model.title}
                      </h3>
                      <p className="job-desc" {...jobReveal}>
                        {model.description}
                      </p>

                      <dl className="spec-list" {...jobReveal}>
                        <div className="spec-row">
                          <dt>Category</dt>
                          <dd>{model.category}</dd>
                        </div>
                        <div className="spec-row">
                          <dt>Date</dt>
                          <dd>{model.date.slice(0, 7)}</dd>
                        </div>
                        <div className="spec-row">
                          <dt>Tools</dt>
                          <dd>{model.tools ?? toolsLabel}</dd>
                        </div>
                        <div className="spec-row">
                          <dt>Materials</dt>
                          <dd>{model.filament ?? materialsLabel}</dd>
                        </div>
                        <div className="spec-row">
                          <dt>File</dt>
                          <dd>
                            STL{" "}
                            {model.fileSize ? (
                              <span className="spec-dim">
                                · {model.fileSize}
                              </span>
                            ) : null}
                          </dd>
                        </div>
                      </dl>

                      {model.stlUrl ? (
                        <div className="job-actions" {...jobReveal}>
                          <a
                            className="pill pill--accent"
                            href={model.stlUrl}
                            download
                            aria-label={`Download STL file for ${model.title}`}
                          >
                            Download STL{" "}
                            <span className="arrow arrow--down" aria-hidden="true">
                              ↓
                            </span>
                          </a>
                        </div>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </Band>
        );
      })}

      {/* ─── Contact strip ─── */}
      <Band
        id="contact"
        index="06"
        title="Contact"
        dark
        className="contact-strip"
        meta={
          <p className="status-pill">
            <span className="dot" aria-hidden="true" />
            {profile.openTo.status}
          </p>
        }
      >
        <div className="container">
          <div className="contact-strip-row">
            <a
              className="contact-email"
              href={`mailto:${profile.email}`}
              data-reveal="rise"
              data-reveal-group="contact"
            >
              {profile.email}
            </a>
            <div
              className="contact-strip-socials"
              data-reveal="rise"
              data-reveal-group="contact"
            >
              <Button variant="outline" href={profile.social.github}>
                GitHub{" "}
                <span className="arrow arrow--ne" aria-hidden="true">↗</span>
              </Button>
              <Button variant="outline" href={profile.social.linkedin}>
                LinkedIn{" "}
                <span className="arrow arrow--ne" aria-hidden="true">↗</span>
              </Button>
            </div>
          </div>
        </div>
      </Band>
    </>
  );
}
