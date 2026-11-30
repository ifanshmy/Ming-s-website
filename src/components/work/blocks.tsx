import type { PhotoName } from "@/content/photos";
import { photos } from "@/content/photos";
import { Photo } from "@/components/Photo";

/**
 * A figure with a caption. Default: natural shape at reading width.
 * `wide`: full story-column width, cropped to a calm landscape frame.
 */
export function Figure({ photo, caption, wide = false }: { photo: PhotoName; caption?: string; wide?: boolean }) {
  return (
    <figure className={`my-12 ${wide ? "" : "max-w-[46rem]"}`}>
      {wide ? (
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
          <Photo name={photo} fill sizes="(min-width: 1024px) 60vw, 100vw" className="h-full w-full" />
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-[1.5rem] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-border-muted">
          <Photo name={photo} sizes="(min-width: 768px) 42rem, 100vw" />
        </div>
      )}
      <figcaption className="mt-3 text-sm text-muted">{caption ?? photos[photo].alt}</figcaption>
    </figure>
  );
}

/**
 * A grid of photos. `cols` = columns on desktop.
 * `natural`: keep each image's own shape (for posters and diagrams that must not be cropped).
 */
export function Gallery({
  photos: list,
  cols = 3,
  caption,
  natural = false,
}: {
  photos: PhotoName[];
  cols?: 2 | 3;
  caption?: string;
  natural?: boolean;
}) {
  const sizes = cols === 3 ? "(min-width: 768px) 22vw, 50vw" : "(min-width: 768px) 32vw, 50vw";
  return (
    <figure className="my-12">
      <ul className={`grid grid-cols-2 gap-3 sm:gap-4 ${cols === 3 ? "md:grid-cols-3" : ""} ${natural ? "items-start" : ""}`}>
        {list.map((p) => (
          <li
            key={p}
            className={
              natural
                ? "relative overflow-hidden rounded-[1.25rem] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-border-muted"
                : "relative aspect-square overflow-hidden rounded-[1.25rem]"
            }
          >
            {natural ? (
              <Photo name={p} sizes={sizes} />
            ) : (
              <Photo name={p} fill sizes={sizes} className="h-full w-full" />
            )}
          </li>
        ))}
      </ul>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}

/** Key/value spec table. */
export function Specs({ rows }: { rows: [string, string][] }) {
  return (
    <table className="my-12 w-full max-w-[46rem] border-t border-border-muted text-sm">
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k} className="border-b border-border-muted">
            <th
              scope="row"
              className="w-2/5 py-4 pr-6 text-left align-top text-sm font-semibold text-accent"
            >
              {k}
            </th>
            <td className="py-4 text-foreground">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Team cards with arched portraits. */
export function Team({
  people,
}: {
  people: { name: string; role: string; photo: PhotoName; note: string }[];
}) {
  return (
    <div className="my-12">
      <ul className="grid gap-8 sm:grid-cols-3">
        {people.map((p) => (
          <li key={p.name}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-blush">
              <Photo
                name={p.photo}
                fill
                sizes="(min-width: 640px) 18rem, 90vw"
                className="h-full w-full"
                imgClassName="object-top"
              />
            </div>
            <p className="mt-4 font-display text-xl">{p.name}</p>
            <p className="mt-1 text-sm font-semibold text-accent">{p.role}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
