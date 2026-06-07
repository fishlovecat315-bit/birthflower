type JsonLdProps = {
  type?: 'WebSite' | 'Article' | 'WebPage';
  data: Record<string, unknown>;
};

export function JsonLd({ type = 'WebSite', data }: JsonLdProps) {
  const baseContext = 'https://schema.org';

  const schema: Record<string, unknown> = {
    '@context': baseContext,
    '@type': type,
    ...data,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
