import Link from "next/link";
import { Fragment } from "react";

/** Converte `[rótulo](/url)` em link e `**texto**` em negrito. */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, index) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const external = /^https?:\/\//.test(href);
          return external ? (
            <a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00e5f0] underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white"
            >
              {label}
            </a>
          ) : (
            <Link
              key={index}
              href={href}
              className="text-[#00e5f0] underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-white"
            >
              {label}
            </Link>
          );
        }

        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) {
          return (
            <strong key={index} className="font-medium text-white">
              {bold[1]}
            </strong>
          );
        }

        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}
