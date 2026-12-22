import markdownit from "markdown-it";

const markdown = markdownit({ html: true });

export default function MarkdownRenderer({ input }: { input: string }) {
  return (
    <div
      className="prose prose-sm text-sm"
      dangerouslySetInnerHTML={{ __html: markdown.render(input) }}
    />
  );
}
