import { ModeToggle } from "@/components/mode-toggle";
import { WorkGallery } from "@/components/work-gallery";
import { work, workTags } from "@/content/work";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-20 sm:py-28">
      <header className="flex items-start justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Dean Curran
          </h1>
          <div className="text-sm text-muted-foreground">Design Engineer</div>
        </div>
        <ModeToggle />
      </header>

      <section className="mt-10 space-y-5 text-[15px] leading-7 text-muted-foreground">
        <p className="text-foreground">
          I design and build thoughtful interfaces—bridging product design and
          frontend engineering.
        </p>
        <p>
          I’m focused on systems, interaction details, and shipping work that
          feels inevitable.
        </p>
        <div className="flex flex-wrap gap-x-3 gap-y-2">
          <a
            href="https://www.linkedin.com/"
            className="underline-offset-4 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/"
            className="underline-offset-4 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="mailto:dean@example.com?subject=Hello"
            className="underline-offset-4 hover:underline"
          >
            Email
          </a>
        </div>
      </section>

      <WorkGallery tags={workTags} items={work} />
    </main>
  );
}
