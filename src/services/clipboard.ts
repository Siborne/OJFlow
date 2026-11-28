export class ClipboardService {
  static copy(text: string): Promise<void> {
    return window.api.copyText(text);
  }
}
