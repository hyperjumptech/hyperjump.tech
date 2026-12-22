export default function ProseHtml({ html }: { html: string }) {
  return (
    <div
      className="prose prose-sm text-sm"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
