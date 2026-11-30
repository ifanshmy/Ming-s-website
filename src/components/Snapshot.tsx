import type { PhotoName } from "@/content/photos";
import { Photo } from "@/components/Photo";

type Tint = "butter" | "blush" | "mint" | "sky" | "lilac";

type Props = {
  name: PhotoName;
  sizes: string;
  /** Rotation in degrees; straightens on hover. */
  tilt?: number;
  tape?: Tint;
  /** Aspect of the photo window, e.g. "4/5". Omit to keep the photo's own shape. */
  aspect?: string;
  caption?: React.ReactNode;
  priority?: boolean;
  alt?: string;
  imgClassName?: string;
  className?: string;
};

/**
 * Her own photos are shown as taped snapshots - the site's one signature
 * treatment, used only for personal portraits (hero, about, highlights intro).
 */
export function Snapshot({ name, sizes, tilt = -2, tape = "butter", aspect, caption, priority, alt, imgClassName = "", className = "" }: Props) {
  return (
    <figure
      data-cursor="view"
      className={`snapshot ${className}`}
      style={{ "--tilt": `${tilt}deg`, "--tape": `var(--${tape}-deep)` } as React.CSSProperties}
    >
      <span aria-hidden className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
      <div className="relative overflow-hidden rounded-[0.85rem]" style={aspect ? { aspectRatio: aspect } : undefined}>
        {aspect ? (
          <Photo name={name} fill sizes={sizes} priority={priority} alt={alt} className="h-full w-full" imgClassName={imgClassName} />
        ) : (
          <Photo name={name} sizes={sizes} priority={priority} alt={alt} imgClassName={imgClassName} />
        )}
      </div>
      {caption && <figcaption className="px-1 pt-3 pb-1 font-display text-base italic leading-snug">{caption}</figcaption>}
    </figure>
  );
}
