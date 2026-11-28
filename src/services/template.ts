import { ClipboardService } from './clipboard';

export class TemplateService {
  static copy(content: string): Promise<void> {
    return ClipboardService.copy(content);
  }
  static exportMarkdown(payload: { markdown: string; fileName: string }): Promise<boolean> {
    return window.api.exportTemplateMarkdown(payload);
  }
}
