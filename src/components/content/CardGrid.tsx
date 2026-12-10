import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type CardItem = {
  href: string;
  title: string;
  text: string;
  /** Linha pequena abaixo do título (segmento, data…). */
  meta?: string;
  external?: boolean;
  /** Imagem de prévia no topo do card. */
  image?: { src: string; alt: string };
};

/** Grade de cards com link (listas do blog, portfólio, cidades e segmentos). */
export default function CardGrid({
  items,
  background = "bg-[#07111f]",
  title,
}: {
  items: CardItem[];
  background?: string;
  title?: string;
}) {
  return (
    <section className={`${background} py-20 text-white sm:py-24`}>
      <div className="mx-auto w-full max-w-[1100px] px-6 sm:px-10 lg:px-8">
        {title && (
          <h2 className="agave-reveal mb-10 text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.05em]">
            {title}
          </h2>
        )}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const content = (
              <>
                {item.image && (
                  <div className="relative -mx-6 -mt-6 mb-6 aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-white/[0.08] bg-[#0d1726]">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                )}
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[19px] font-medium leading-[1.3] tracking-[-0.03em] text-white transition-colors group-hover:text-[#00e5f0]">
                    {item.title}
                  </h3>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[#00e5f0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
                {item.meta && <p className="mt-2 text-[12px] text-slate-500">{item.meta}</p>}
                <p className="mt-4 text-[14px] font-light leading-[1.8] text-slate-400">{item.text}</p>
              </>
            );
            const className =
              "agave-card group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6";

            return (
              <li
                key={item.href}
                className="agave-reveal"
                style={{ transitionDelay: `${Math.min(index, 6) * 80}ms` }}
              >
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                    {content}
                  </a>
                ) : (
                  <Link href={item.href} className={className}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
