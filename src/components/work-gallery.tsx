"use client";

import * as React from "react";

import type { WorkItem } from "@/content/work";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  tags: readonly string[];
  items: WorkItem[];
};

export function WorkGallery({ tags, items }: Props) {
  const [active, setActive] = React.useState(tags[0] ?? "All");

  const filtered = React.useMemo(() => {
    if (!active || active === "All") return items;
    return items.filter((it) => it.tags.includes(active));
  }, [active, items]);

  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <Button
            key={tag}
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setActive(tag)}
            className={cn(
              "h-8 rounded-full px-3 text-sm",
              active === tag &&
                "bg-muted text-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {tag}
          </Button>
        ))}
      </div>

      <div className="mt-8 space-y-6">
        {filtered.map((item) => (
          <article key={item.id} className="space-y-2">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <div className="text-sm text-muted-foreground">
                {item.org ?? item.tags[0] ?? "Work"}
              </div>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-base font-medium tracking-tight underline-offset-4 hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.title}
                </a>
              ) : (
                <div className="text-base font-medium tracking-tight">
                  {item.title}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {item.tags.map((t) => (
                <Badge key={t} variant="secondary" className="rounded-full">
                  {t}
                </Badge>
              ))}
            </div>

            {item.collaborators?.length ? (
              <div className="text-sm text-muted-foreground">
                Designed with{" "}
                {item.collaborators.map((c, idx) => (
                  <React.Fragment key={c.name}>
                    {idx > 0 ? ", " : ""}
                    {c.href ? (
                      <a
                        href={c.href}
                        className="underline-offset-4 hover:underline"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {c.name}
                      </a>
                    ) : (
                      <span>{c.name}</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

