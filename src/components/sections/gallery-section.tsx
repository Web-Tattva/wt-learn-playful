import { Image, Section } from "@/components/primitives";
import type { GalleryItem, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type GallerySectionProps = SectionBaseProps & {
  copy: SectionCopy;
  items: GalleryItem[];
  viewAll?: { label: string; href: string };
  externalLabel?: string;
};

export function GallerySection({
  id,
  tone,
  copy,
  items,
  viewAll,
  externalLabel,
}: GallerySectionProps) {
  if (items.length === 0) return null;
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader id={`${id}-heading`} copy={copy} viewAll={viewAll} externalLabel={externalLabel} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <figure
            key={item.src}
            className="group overflow-hidden rounded-3xl border-2 bg-card shadow-sm"
          >
            <div className="overflow-hidden bg-surface">
              <Image
                image={item}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            {item.caption ? (
              <figcaption className="px-4 py-3 text-sm font-semibold text-foreground">
                {item.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </Section>
  );
}
