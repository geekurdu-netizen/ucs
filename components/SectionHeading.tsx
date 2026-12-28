export default function SectionHeading({
  eyebrow,
  title,
  children,
  center = false,
  light = false,
  id,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  center?: boolean;
  light?: boolean;
  id?: string;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${light ? "!text-white/70" : ""}`}>{eyebrow}</p>
      <h2 id={id} className={`h-section mt-4 ${light ? "text-white" : ""}`}>
        {title}
      </h2>
      {children && (
        <p className={`lead mt-4 ${light ? "!text-white/70" : ""}`}>{children}</p>
      )}
    </div>
  );
}
