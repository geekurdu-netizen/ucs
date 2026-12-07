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
      className="flex shrink-0 items-center leading-none"
      aria-label={`${SITE.name} home`}
    >
      <Image
        src={light ? "/light-logo.svg" : "/logo.svg"}
        alt={SITE.name}
        width={1200}
        height={408}
        priority
        unoptimized
        className="h-9 w-auto sm:h-10"
      />
    </a>
  );
}