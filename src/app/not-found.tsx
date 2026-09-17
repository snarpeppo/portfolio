import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section className="pt-24 md:pt-32">
      <div className="flex justify-center">
        <Card className="max-w-md text-center">
          <p className="text-6xl font-bold tracking-tight text-primary">404</p>
          <h1 className="mt-4 text-2xl font-bold text-on-surface">
            Page not found
          </h1>
          <p className="mt-2 text-on-surface-variant">
            The page you&rsquo;re looking for doesn&rsquo;t exist or may have
            been moved.
          </p>
          <div className="mt-6 flex justify-center">
            <Button href="/">Back home</Button>
          </div>
        </Card>
      </div>
    </Section>
  );
}
