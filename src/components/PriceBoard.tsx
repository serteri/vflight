import Link from "next/link";
import { categories, extraHourPrice, formatPrice, travelNote, type CategoryId } from "@/data/vflight";

export default function PriceBoard({ ids = ["professional", "private"] }: { ids?: CategoryId[] }) {
  return (
    <div className="container-page py-8">
      <div className={`grid items-start gap-6 ${ids.length > 1 ? "lg:grid-cols-2" : "max-w-3xl"}`}>
        {ids.map((id) => {
          const category = categories[id];
          return (
            <article key={id} className="card flex flex-col">
              <h3 className="text-2xl font-semibold text-ink">{category.title}</h3>
              <p className="mt-2 text-sm">{category.summary}</p>
              <dl className="mt-4 divide-y divide-edge border-y border-edge">
                {category.options.map((o) => (
                  <div key={o.id} className="flex items-center justify-between gap-4 py-3">
                    <dt>
                      <span className="block text-ink">{o.label}</span>
                      <span className="text-sm">{o.detail}</span>
                    </dt>
                    <dd className="text-2xl font-bold tabular-nums text-brand">{formatPrice(o.price)}</dd>
                  </div>
                ))}
                {category.options.some((o) => o.extendable) && (
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-ink">Every additional hour</dt>
                    <dd className="text-2xl font-bold tabular-nums text-brand">{formatPrice(extraHourPrice)}</dd>
                  </div>
                )}
              </dl>
              <Link href={`/book-a-session?type=${id}`} className="btn btn-primary mt-5">
                Book {category.label.toLowerCase()}
              </Link>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-sm">
        <span className="text-caution">{travelNote}.</span> All prices are inclusive of GST.
      </p>
    </div>
  );
}
