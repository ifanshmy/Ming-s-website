import type { PhotoName } from "@/content/photos";
import { photos } from "@/content/photos";
import { Photo } from "@/components/Photo";

/** A single wide figure with a caption. */
export function Figure({
  photo,
  caption,
  wide = false,
}: {
  photo: PhotoName;
  caption?: string;
  wide?: boolean;
}) {
  return (
    <figure className={`my-12 ${wide ? "lg:-mx-24" : ""}`}>
      <div className="overflow-hidden rounded-[1.5rem]">
        <Photo
          name={photo}
          sizes={
            wide
              ? "(min-width: 1024px) 60rem, 100vw"
              : "(min-width: 768px) 45rem, 100vw"
          }
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        {caption ?? photos[photo].alt}
      </figcaption>
    </figure>
  );
}

/** A grid of photos. `cols` = columns on desktop. */
export function Gallery({
  photos: list,
  cols = 3,
  caption,
}: {
  photos: PhotoName[];
  cols?: 2 | 3;
  caption?: string;
}) {
  return (
    <figure className="my-12 lg:-mx-24">
      <ul
        className={`grid grid-cols-2 gap-3 sm:gap-4 ${cols === 3 ? "md:grid-cols-3" : ""}`}
      >
        {list.map((p) => (
          <li
            key={p}
            className="relative aspect-square overflow-hidden rounded-[1.25rem]"
          >
            <Photo
              name={p}
              fill
              sizes={
                cols === 3
                  ? "(min-width: 768px) 20rem, 50vw"
                  : "(min-width: 768px) 30rem, 50vw"
              }
              className="h-full w-full"
            />
          </li>
        ))}
      </ul>
      {caption && (
        <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}

/** Key/value spec table. */
export function Specs({ rows }: { rows: [string, string][] }) {
  return (
    <table className="my-12 w-full border-t border-border-muted text-sm">
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k} className="border-b border-border-muted">
            <th
              scope="row"
              className="eyebrow w-2/5 py-4 pr-6 text-left align-top text-accent"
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
    <div className="my-12 lg:-mx-24">
      <ul className="grid gap-8 sm:grid-cols-3">
        {people.map((p) => (
          <li key={p.name}>
            <div className="arch relative aspect-[3/4] bg-surface-blush">
              <Photo
                name={p.photo}
                fill
                sizes="(min-width: 640px) 18rem, 90vw"
                className="h-full w-full"
                imgClassName="object-top"
              />
            </div>
            <p className="mt-4 font-display text-xl">{p.name}</p>
            <p className="eyebrow mt-1 text-accent">{p.role}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
