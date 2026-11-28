import { useMemo } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { java } from '@codemirror/lang-java';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { rust } from '@codemirror/lang-rust';
import { oneDark } from '@codemirror/theme-one-dark';

const LANGUAGE_EXTENSIONS = {
  cpp: () => cpp(),
  c: () => cpp(),
  java: () => java(),
  javascript: () => javascript(),
  python: () => python(),
  rust: () => rust(),
} as const;

export function CodeEditor({
  value,
  language,
  placeholder,
  ariaLabel,
  className,
  testId,
  'data-testid': dataTestId,
  readOnly = false,
  minHeight = '260px',
  onChange,
}: {
  value: string;
  language: string;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  testId?: string;
  'data-testid'?: string;
  readOnly?: boolean;
  minHeight?: string;
  onChange: (value: string) => void;
}) {
  const extensions = useMemo(() => {
    const extension = LANGUAGE_EXTENSIONS[language as keyof typeof LANGUAGE_EXTENSIONS];
    return extension ? [extension()] : [];
  }, [language]);

  return (
    <div className={className} aria-label={ariaLabel} data-testid={testId ?? dataTestId}>
      <CodeMirror
        value={value}
        height="100%"
        minHeight={minHeight}
        placeholder={placeholder}
        extensions={extensions}
        theme={oneDark}
        readOnly={readOnly}
        editable={!readOnly}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLine: true,
          foldGutter: true,
          bracketMatching: true,
          autocompletion: true,
        }}
        onChange={onChange}
      />
    </div>
  );
}
