import type { ShortcutSettings, WindowCloseBehavior } from '../../shared/types';

export interface NotificationSettings {
  enabled: boolean;
  reminderMinutes: number;
}

export class SystemService {
  static getNotification(): Promise<NotificationSettings> {
    return window.api.getNotification();
  }

  static setNotification(settings: NotificationSettings): Promise<void> {
    return window.api.setNotification(settings);
  }

  static getAutoLaunch(): Promise<boolean> {
    return window.api.getAutoLaunch();
  }

  static setAutoLaunch(enabled: boolean): Promise<void> {
    return window.api.setAutoLaunch(enabled);
  }

  static setShortcutSettings(
    settings: ShortcutSettings,
  ): Promise<{ success: boolean; error?: string }> {
    return window.api.setShortcutSettings(settings);
  }

  static getCloseBehavior(): Promise<WindowCloseBehavior> {
    return window.store.get('ui.closeBehavior').then(value => (value === 'quit' ? 'quit' : 'tray'));
  }

  static setCloseBehavior(behavior: WindowCloseBehavior): Promise<void> {
    return window.store.set('ui.closeBehavior', behavior);
  }
}
