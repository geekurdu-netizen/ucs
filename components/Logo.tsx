import Image from "next/image";
import { SITE } from "@/lib/site";

export default function Logo({
  light = false,
  href = "#top",
}: {
  light?: boolean;
  href?: string;
}) {
  return (
    <a
      href={href}
      className="flex items-center leading-none"
      aria-label={`${SITE.name} home`}
    >
      <Image
        src="/logo.svg"
        alt={SITE.name}
        width={1200}
        height={408}
        priority
        unoptimized
        className="h-11 w-auto sm:h-12"
      />
    </a>
  );
}