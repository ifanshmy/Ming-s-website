import Image from "next/image";
import { photos, type PhotoName } from "@/content/photos";

type Props = {
  name: PhotoName;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Fill the parent box (parent must be positioned and sized). */
  fill?: boolean;
  alt?: string;
};

/**
 * Every photo on the site goes through here: pre-sized WebP via the custom
 * loader, the photo's average colour as a placeholder, and a default alt text.
 */
export function Photo({ name, sizes, className = "", imgClassName = "", priority, fill, alt }: Props) {
  const p = photos[name];
  const style = { backgroundColor: p.tone };
  if (fill) {
    return (
      <div className={`relative ${className}`} style={style}>
        <Image src={p.src} alt={alt ?? p.alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
      </div>
    );
  }
  return (
    <Image
      src={p.src}
      alt={alt ?? p.alt}
      width={p.width}
      height={p.height}
      sizes={sizes}
      priority={priority}
      className={`h-auto w-full ${className} ${imgClassName}`}
      style={style}
    />
  );
}
