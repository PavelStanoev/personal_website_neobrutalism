import type { MDXComponents } from 'mdx/types';
import { ReactNode } from 'react';

const CustomH1 = ({ children }: { children: ReactNode }) => (
  <h1 className="text-4xl font-bold text-foreground mb-6 mt-8 first:mt-0 border-b-4 border-border pb-2">
    {children}
  </h1>
);

const CustomH2 = ({ children }: { children: ReactNode }) => (
  <h2 className="text-2xl font-bold text-foreground mb-4 mt-6">
    {children}
  </h2>
);

const CustomH3 = ({ children }: { children: ReactNode }) => (
  <h3 className="text-xl font-semibold text-foreground mb-3 mt-5">
    {children}
  </h3>
);

const CustomP = ({ children }: { children: ReactNode }) => (
  <p className="text-foreground/90 mb-4 leading-relaxed text-base">
    {children}
  </p>
);

const CustomUl = ({ children }: { children: ReactNode }) => (
  <ul className="list-disc list-inside mb-4 space-y-2 text-foreground/90">
    {children}
  </ul>
);

const CustomLi = ({ children }: { children: ReactNode }) => (
  <li className="leading-relaxed">
    {children}
  </li>
);

const CustomCode = ({ children }: { children: ReactNode }) => (
  <code className="bg-main/20 px-2 py-1 rounded text-sm font-mono text-foreground border border-border">
    {children}
  </code>
);

const CustomPre = ({ children }: { children: ReactNode }) => (
  <pre className="bg-main/10 border-2 border-border p-4 rounded-lg overflow-x-auto mb-4">
    <code className="text-sm font-mono text-foreground">
      {children}
    </code>
  </pre>
);

const CustomBlockquote = ({ children }: { children: ReactNode }) => (
  <blockquote className="border-l-4 border-border pl-4 py-2 mb-4 italic text-foreground/80 bg-main/5">
    {children}
  </blockquote>
);

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: CustomH1,
    h2: CustomH2,
    h3: CustomH3,
    p: CustomP,
    ul: CustomUl,
    li: CustomLi,
    code: CustomCode,
    pre: CustomPre,
    blockquote: CustomBlockquote,
    ...components,
  };
}