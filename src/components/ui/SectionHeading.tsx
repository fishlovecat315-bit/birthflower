type SectionHeadingProps = {
  as?: 'h1' | 'h2' | 'h3';
  children: React.ReactNode;
  className?: string;
  subtitle?: string;
};

export function SectionHeading({
  as: Tag = 'h2',
  children,
  className = '',
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <Tag className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink leading-tight">
        {children}
      </Tag>
      {subtitle && (
        <p className="mt-3 text-ink-light text-lg md:text-xl max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
