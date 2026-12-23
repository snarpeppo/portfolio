import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cssVars } from "@/lib/format";
import { profile } from "@/lib/content";

export default function NotFound() {
  return (
    <>
      <div className="meta-band">
        <div className="container meta-band-inner">
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 60 })}
          >
            <span className="meta-key">[Error]</span>{" "}
            <span className="meta-val">404 — Not found</span>
          </p>
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 110 })}
          >
            <span className="meta-key">[Status]</span>{" "}
            <span className="meta-val">Print failed</span>
          </p>
          <p
            className="meta-cell"
            data-load="rise"
            style={cssVars({ "--d": 160 })}
          >
            <span className="meta-key">[Action]</span>{" "}
            <span className="meta-val">Reprint from start</span>
          </p>
        </div>
      </div>

      <Container className="page-head">
        <div className="page-title-row">
          <h1
            className="page-title"
            data-load="rise"
            style={cssVars({ "--d": 120 })}
          >
            404
          </h1>
        </div>
        <p
          className="page-sub body-lg"
          data-load="rise"
          style={cssVars({ "--d": 200 })}
        >
          This page failed first-layer adhesion. The model you&rsquo;re looking
          for didn&rsquo;t make it to the print bed. Check the URL, or head
          back and start a fresh print.
        </p>
        <div
          className="hero-actions"
          data-load="rise"
          style={cssVars({ "--d": 260 })}
        >
          <Button variant="accent" href="/">
            Reprint from the start
          </Button>
          <Button variant="outline" href="/projects">
            Projects <span className="arrow" aria-hidden="true">→</span>
          </Button>
          <Button variant="outline" href="/models">
            3D Models <span className="arrow" aria-hidden="true">→</span>
          </Button>
        </div>
        <p
          className="nf-contact"
          data-load="rise"
          style={cssVars({ "--d": 320 })}
        >
          Nothing fits? Write to{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      </Container>
    </>
  );
}
