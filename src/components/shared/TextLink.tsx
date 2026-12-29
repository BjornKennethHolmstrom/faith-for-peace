import type { ReactNode } from 'react';

// Returns a renderer for a tag in a translated text, e.g. t.rich('note', { report: textLink(url) })
export function textLink(href: string) {
  return function TextLink(chunks: ReactNode) {
    return (
      <a href={href} className="underline hover:text-black">
        {chunks}
      </a>
    );
  };
}
