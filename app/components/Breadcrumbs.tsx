import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import { breadcrumbSchema, type Crumb } from "@/lib/jsonld";

/** Visible breadcrumb trail plus matching BreadcrumbList JSON-LD. The last item is the current page. */
export default function Breadcrumbs({
  items,
  className = "",
}: {
  items: Crumb[];
  className?: string;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-2">
                {isLast ? (
                  <span aria-current="page" className="max-w-[260px] truncate">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.path} className="opacity-80 hover:opacity-100 hover:underline">
                      {item.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
