"use client";

import { useEffect } from "react";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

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
    <Section className="pt-24 md:pt-32">
      <div className="flex justify-center">
        <Card className="max-w-md text-center md:p-8">
          <h1 className="text-headline text-heading">
            Something went wrong
          </h1>
          <p className="mt-2 text-body text-on-surface-variant">
            An unexpected error occurred. Please try again.
          </p>
          <div className="mt-6 flex justify-center">
            <Button variant="primary" onClick={() => unstable_retry()}>Try again</Button>
          </div>
        </Card>
      </div>
    </Section>
  );
}
