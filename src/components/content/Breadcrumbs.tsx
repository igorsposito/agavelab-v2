import Link from "next/link";
import { ChevronRight } from "lucide-react";

import type { Crumb } from "@/content/types";

/** Migalhas de pão visíveis (o schema BreadcrumbList é gerado à parte). */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Você está em" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-slate-400">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-slate-300">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="transition-colors hover:text-[#00e5f0]">
                    {item.name}
                  </Link>
                  <ChevronRight size={12} className="text-slate-600" aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
