import type { ThemeMode } from '@domain/settings';
import { STORAGE_KEYS } from '@data/storage/keys';
import { storage } from '@data/storage/storage';

export const settingsRepository = {
  async getThemeMode(): Promise<ThemeMode | null> {
    const mode = await storage.getJson<ThemeMode>(STORAGE_KEYS.THEME_MODE);
    return mode === 'light' || mode === 'dark' ? mode : null;
  },

  async saveThemeMode(mode: ThemeMode): Promise<void> {
    await storage.setJson<ThemeMode>(STORAGE_KEYS.THEME_MODE, mode);
  },
};