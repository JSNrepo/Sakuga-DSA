import type { Difficulty, ProblemNode } from '../types';

export type BrowserNotificationState = 'granted' | 'denied' | 'default' | 'unsupported';

/** Default think timer: 10m for Warm-Up mini-levels, 30m for Hard, 20m for Easy & Medium */
export function getDefaultTimerSeconds(difficulty: Difficulty, isWarmup?: boolean): number {
  if (isWarmup) return 10 * 60;
  return difficulty === 'Hard' ? 30 * 60 : 20 * 60;
}

/** Format seconds into crisp MM:SS tabular string */
export function formatTimerSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getBrowserNotificationState(): BrowserNotificationState {
  if (typeof window === 'undefined' || typeof window.Notification === 'undefined') {
    return 'unsupported';
  }
  return window.Notification.permission as BrowserNotificationState;
}

/**
 * Requests browser push notification permission on a direct user click.
 * Returns the resulting permission state cleanly without throwing inside sandboxed frames.
 */
export async function requestBrowserNotificationPermission(): Promise<BrowserNotificationState> {
  if (typeof window === 'undefined' || typeof window.Notification === 'undefined') {
    return 'unsupported';
  }
  if (window.Notification.permission !== 'default') {
    return window.Notification.permission as BrowserNotificationState;
  }
  try {
    const result = await window.Notification.requestPermission();
    return result as BrowserNotificationState;
  } catch {
    return getBrowserNotificationState();
  }
}

/**
 * Sends a native OS-level browser push notification when the think timer finishes.
 * Works even when the user is on another tab or has minimized the browser window.
 * Strictly reminds the user to go watch a tutorial — no external links included.
 */
export function sendTimerExpiredPushNotification(problem: ProblemNode): boolean {
  if (typeof window === 'undefined' || typeof window.Notification === 'undefined') {
    return false;
  }
  if (window.Notification.permission !== 'granted') {
    return false;
  }

  try {
    const notification = new window.Notification("Time's Up — Go Watch a Tutorial!", {
      body: `You gave LC #${problem.lcNumber} (${problem.title}) a solid think. Stop spinning your wheels and go watch a tutorial to trigger the aha moment!`,
      tag: `sakuga-timer-expired-${problem.id}`,
      requireInteraction: true,
      icon: './favicon.ico',
    });

    notification.onclick = () => {
      try {
        window.focus();
      } catch {
        // Ignore focus restriction
      }
      notification.close();
    };

    return true;
  } catch {
    return false;
  }
}
