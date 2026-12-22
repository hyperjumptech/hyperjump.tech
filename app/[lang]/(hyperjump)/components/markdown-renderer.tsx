import markdownit from "markdown-it";

import ProseHtml from "./prose-html";

const markdown = markdownit({ html: true });

export default function MarkdownRenderer({ input }: { input: string }) {
  return <ProseHtml html={markdown.render(input)} />;
}
