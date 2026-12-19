import type { DocBlock } from "@/content/docs";
import { CodeBlock } from "@/components/code-block";

function InlineText({ text }: { text: string }) {
  return text.split(/(`[^`]+`)/g).map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code className="inline-code" key={`${part}-${index}`}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

export function ArticleContent({ blocks }: { blocks: DocBlock[] }) {
  return (
    <div className="article-content">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return <p key={`p-${index}`}><InlineText text={block.text} /></p>;
          case "heading": {
            const anchor = <a className="heading-anchor" href={`#${block.id}`} aria-label={`Link to ${block.text}`}>#</a>;
            if (block.level === 2) {
              return <h2 id={block.id} key={block.id}>{block.text}{anchor}</h2>;
            }
            return <h3 id={block.id} key={block.id}>{block.text}{anchor}</h3>;
          }
          case "list":
            return <ul key={`list-${index}`}>{block.items.map((item) => <li key={item}><InlineText text={item} /></li>)}</ul>;
          case "steps":
            return <ol className="steps-list" key={`steps-${index}`}>{block.items.map((item) => <li key={item.title}><strong>{item.title}</strong><span><InlineText text={item.text} /></span></li>)}</ol>;
          case "code":
            return <CodeBlock key={`code-${index}`} code={block.code} language={block.language} label={block.label} />;
          case "callout":
            return <aside className={`callout callout-${block.tone}`} key={`callout-${index}`}><p className="callout-title">{block.title}</p><p><InlineText text={block.text} /></p></aside>;
          case "table":
            return <div className="table-wrap" key={`table-${index}`} role="region" aria-label={`${block.headers.join(", ")} table`} tabIndex={0}><table><thead><tr>{block.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{block.rows.map((row, rowIndex) => <tr key={`row-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`cell-${cellIndex}`}><InlineText text={cell} /></td>)}</tr>)}</tbody></table></div>;
        }
      })}
    </div>
  );
}
