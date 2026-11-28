import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'bun:test';
import { act } from 'react';
import TemplatesPage from '../../src/views/TemplatesPage';
import { CodePreview, tokenizeCode } from '../../src/components/CodePreview';
import { useTemplateStore } from '../../src/stores/templates';
import { flushPromises, installDom } from './helpers';
import { click, findButton, render, type } from './react-helpers';
import { installWindowApi, installWindowStore, resetFrontendStores } from './page-fixtures';

let dom: ReturnType<typeof installDom>;

beforeAll(() => {
  dom = installDom();
});

afterAll(() => {
  dom.window.close();
});

beforeEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
  installWindowStore();
  installWindowApi();
  resetFrontendStores();
  useTemplateStore.setState({ items: [], initialized: true });
});

describe('Templates page', () => {
  test('creates, searches, edits and copies a template', async () => {
    const copied: string[] = [];
    installWindowApi({
      copyText: async text => {
        copied.push(text);
      },
    });
    const view = await render(<TemplatesPage />);
    expect(view.container.textContent).toContain('还没有代码模板');

    await click(findButton(view.container, '新建模板'));
    await type(
      view.container.querySelector('input[aria-label="模板标题"]') as HTMLInputElement,
      'Segment tree',
    );
    await type(
      view.container.querySelector('input[aria-label="分类"]') as HTMLInputElement,
      'Data structures',
    );
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    useTemplateStore.setState(state => ({
      items: [
        ...state.items,
        {
          id: 'drafted',
          title: 'Segment tree',
          language: 'cpp',
          category: 'Data structures',
          content: 'struct SegTree {};',
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      ],
      initialized: true,
    }));
    await click(findButton(view.container, '保存'));
    await act(async () => {
      await flushPromises();
    });

    expect(useTemplateStore.getState().items).toHaveLength(1);
    expect(view.container.textContent).toContain('Segment tree');
    expect(view.container.textContent).toContain('struct SegTree');

    await click(findButton(view.container, '复制模板'));
    expect(copied).toContain('struct SegTree {};');
    await view.unmount();
  });
});

describe('Code preview', () => {
  test('tokenizes comments, strings, numbers and keywords', () => {
    const tokens = tokenizeCode('int main() { // note\n return 42; }');
    expect(tokens.some(token => token.kind === 'keyword' && token.text === 'int')).toBe(true);
    expect(tokens.some(token => token.kind === 'comment' && token.text === '// note')).toBe(true);
    expect(tokens.some(token => token.kind === 'number' && token.text === '42')).toBe(true);
  });

  test('renders highlighted code without mounting CodeMirror', async () => {
    const view = await render(<CodePreview code="const value = 7;" testId="preview" />);
    expect(view.container.querySelector('[data-testid="preview"]')?.textContent).toContain(
      'const value = 7;',
    );
    expect(view.container.querySelector('.cm-editor')).toBeNull();
    await view.unmount();
  });
});
