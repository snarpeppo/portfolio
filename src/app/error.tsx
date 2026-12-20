"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <div className="meta-band">
        <div className="container meta-band-inner">
          <p className="meta-cell">
            <span className="meta-key">[Error]</span>{" "}
            <span className="meta-val">Unexpected failure</span>
          </p>
          <p className="meta-cell">
            <span className="meta-key">[Status]</span>{" "}
            <span className="meta-val">Print interrupted</span>
          </p>
          <p className="meta-cell">
            <span className="meta-key">[Action]</span>{" "}
            <span className="meta-val">Retry</span>
          </p>
        </div>
      </div>

      <Container className="page-head">
        <div className="page-title-row">
          <h1 className="page-title">Something went wrong</h1>
        </div>
        <p className="page-sub body-lg">
          An unexpected error occurred. Please try again.
        </p>
        <div className="hero-actions">
          <Button variant="accent" onClick={() => unstable_retry()}>
            Try again
          </Button>
          <Button variant="outline" href="/">
            Back to index <span className="arrow" aria-hidden="true">→</span>
          </Button>
        </div>
      </Container>
    </>
  );
}
