import { useMemo } from 'react';
import { cn } from '@/lib/utils';

const TOKEN_PATTERN =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b(?:auto|bool|break|case|catch|char|class|const|constexpr|continue|default|delete|do|double|else|enum|explicit|false|float|for|friend|if|inline|int|long|namespace|new|nullptr|operator|private|protected|public|return|short|signed|sizeof|static|struct|switch|template|this|throw|true|try|typedef|typename|union|unsigned|using|virtual|void|volatile|while|async|await|def|elif|except|finally|from|import|in|is|lambda|None|not|or|pass|raise|with|yield|fun|let|mut|impl|match|mod|pub|trait|type|where)\b)/g;

type TokenKind = 'comment' | 'string' | 'number' | 'keyword' | 'plain';

interface Token {
  text: string;
  kind: TokenKind;
}

function classify(token: string): TokenKind {
  if (token.startsWith('//') || token.startsWith('/*') || token.startsWith('#')) return 'comment';
  if (token.startsWith('"') || token.startsWith("'")) return 'string';
  if (/^\d/.test(token)) return 'number';
  return 'keyword';
}

export function tokenizeCode(source: string): Token[] {
  const tokens: Token[] = [];
  let cursor = 0;
  for (const match of source.matchAll(TOKEN_PATTERN)) {
    const index = match.index ?? 0;
    if (index > cursor) {
      tokens.push({ text: source.slice(cursor, index), kind: 'plain' });
    }
    tokens.push({ text: match[0], kind: classify(match[0]) });
    cursor = index + match[0].length;
  }
  if (cursor < source.length) {
    tokens.push({ text: source.slice(cursor), kind: 'plain' });
  }
  return tokens;
}

const TOKEN_CLASS: Record<TokenKind, string> = {
  comment: 'text-slate-500',
  string: 'text-emerald-300',
  number: 'text-amber-300',
  keyword: 'text-sky-300',
  plain: 'text-slate-200',
};

export function CodePreview({
  code,
  className,
  testId,
}: {
  code: string;
  className?: string;
  testId?: string;
}) {
  const tokens = useMemo(() => tokenizeCode(code), [code]);
  return (
    <pre
      className={cn(
        'scrollbar-thin overflow-auto whitespace-pre-wrap break-words rounded-[var(--radius-md)] bg-[#111827] p-4 font-mono text-xs leading-6',
        className,
      )}
      data-testid={testId}
    >
      <code>
        {tokens.map((token, index) => (
          <span key={index} className={TOKEN_CLASS[token.kind]}>
            {token.text}
          </span>
        ))}
      </code>
    </pre>
  );
}
