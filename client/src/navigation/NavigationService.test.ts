import { afterEach, describe, expect, it, vi } from 'vitest';
import { NavigationService } from './NavigationService';

describe('NavigationService single-note close', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(['closeNote', 'closeAllNotes'] as const)(
    '%s clears the note without navigating back',
    async (closeMethod) => {
      let currentParams = new URLSearchParams('note=note-1&view=archive');
      const navigate = vi.fn((url: string | { search: string }) => {
        if (typeof url !== 'string') {
          currentParams = new URLSearchParams(url.search);
        }
      });
      const service = new NavigationService(navigate, () => currentParams);
      const historyBack = vi.spyOn(window.history, 'back');

      if (closeMethod === 'closeNote') {
        await service.closeNote('close-button');
      } else {
        await service.closeAllNotes();
      }

      expect(currentParams.has('note')).toBe(false);
      expect(currentParams.get('view')).toBe('archive');
      expect(navigate).toHaveBeenCalledWith({ search: 'view=archive' }, { replace: true });
      expect(historyBack).not.toHaveBeenCalled();
    }
  );
});