import { Inter } from 'next/font/google';

// The same strip on every UCS site. Keep the four copies alike.
const font = Inter({ subsets: ['latin'] });

const SITES = [
  ['Website', 'https://www.ucs.com.pk'],
  ['U-Stack', 'https://ustack.ucs.com.pk'],
  ['Digital Studio', 'https://studio.ucs.com.pk'],
  ['Portal', 'https://app.ucs.com.pk'],
] as const;

export default function CompanyBar() {
  return (
    <div className={`${font.className} bg-[#010F27] text-xs font-medium text-white/65`}>
      <div className="mx-auto flex h-9 w-full max-w-[80rem] items-center justify-between gap-6 px-5 lg:px-8">
        <p className="hidden whitespace-nowrap md:block">
          A project of{' '}
          <a href="https://www.ucs.com.pk" className="font-semibold text-white hover:underline">
            UniLink Courier Solutions (PVT) Ltd.
          </a>
        </p>
        <nav aria-label="UCS sites" className="flex h-full gap-4 sm:gap-6">
          {SITES.map(([name, href]) => (
            <a
              key={name}
              href={href}
              aria-current={name === 'Website' ? 'page' : undefined}
              className={`flex items-center whitespace-nowrap border-y-2 border-t-transparent transition hover:text-white ${
                name === 'Website' ? 'border-b-[#E70208] text-white' : 'border-b-transparent'
              }`}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
