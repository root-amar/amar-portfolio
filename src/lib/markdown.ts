/* eslint-disable @typescript-eslint/no-explicit-any */
import { Marked } from "marked";
import hljs from "highlight.js";

export function renderMarkdown(content: string): string {
  const marked = new Marked({
    gfm: true,
    breaks: false,
  });

  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const cleanText = text
          .replace(/<[^>]+>/g, "")
          .replace(/^[\uD800-\uDBFF\uDC00-\uDFFF\u2600-\u27BF\s]+/, "")
          .trim();
        const id = cleanText
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");

        const tag = `h${depth}`;
        return `<${tag} id="${id}" class="group flex items-center justify-between">${text}<a href="#${id}" class="opacity-0 group-hover:opacity-100 text-[#34D399] text-xs font-mono ml-2 transition-opacity" title="Anchor link">#</a></${tag}>\n`;
      },

      code({ text, lang }) {
        const cleanLang = lang ? lang.trim().toLowerCase().split(/\s+/)[0] : "";
        let highlighted = "";

        if (cleanLang && hljs.getLanguage(cleanLang)) {
          try {
            highlighted = hljs.highlight(text, {
              language: cleanLang,
              ignoreIllegals: true,
            }).value;
          } catch {
            highlighted = hljs.highlightAuto(text).value;
          }
        } else {
          highlighted = hljs.highlightAuto(text).value;
        }

        const displayLang = cleanLang || "terminal";

        return `<div class="code-block my-5 rounded-lg border border-[#303030] bg-[#0c0c0c] overflow-hidden">
  <div class="flex items-center justify-between px-4 py-1.5 border-b border-[#303030] bg-[#141414] text-[11px] font-mono text-[#A3A3A3]">
    <span class="text-[#34D399] font-medium uppercase tracking-wider">${displayLang}</span>
    <button type="button" class="copy-code-btn inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] uppercase font-mono tracking-wider text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#252525] border border-[#303030] transition-colors" data-code="${encodeURIComponent(
      text
    )}">
      COPY
    </button>
  </div>
  <pre class="p-4 overflow-x-auto text-xs font-mono text-[#F5F5F5] leading-relaxed"><code>${highlighted}</code></pre>
</div>\n`;
      },

      table(token: any) {
        let headerCells = "";
        for (let r = 0; r < token.header.length; r++) {
          headerCells += this.tablecell(token.header[r]);
        }
        const headerRow = this.tablerow({ text: headerCells });

        let bodyRows = "";
        for (let r = 0; r < token.rows.length; r++) {
          const row = token.rows[r];
          let rowCells = "";
          for (let i = 0; i < row.length; i++) {
            rowCells += this.tablecell(row[i]);
          }
          bodyRows += this.tablerow({ text: rowCells });
        }

        const tbody = bodyRows ? `<tbody>${bodyRows}</tbody>` : "";
        return `<div class="my-6 overflow-x-auto rounded-lg border border-[#303030]">
  <table class="w-full text-left font-mono text-xs text-[#A3A3A3] border-collapse">
    <thead class="bg-[#171717] text-[#F5F5F5] border-b border-[#303030]">
      ${headerRow}
    </thead>
    ${tbody}
  </table>
</div>\n`;
      },

      image({ href, text }) {
        return `<figure class="my-6 space-y-2">
  <div class="rounded-lg overflow-hidden border border-[#303030] bg-[#0c0c0c] p-1 flex justify-center">
    <img src="${href}" alt="${text || "Screenshot"}" class="max-w-full h-auto object-contain rounded" loading="lazy" />
  </div>
  ${
    text
      ? `<figcaption class="text-center font-mono text-[11px] text-[#A3A3A3] italic">${text}</figcaption>`
      : ""
  }
</figure>\n`;
      },
    },
  });

  return marked.parse(content) as string;
}

