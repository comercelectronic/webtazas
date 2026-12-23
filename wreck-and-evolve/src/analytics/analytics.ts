export type EventName = 'game_loaded' | 'gameplay_started' | 'first_movement' | 'first_destruction' | 'first_reward' | 'first_upgrade' | 'first_evolution' | 'level_started' | 'level_completed' | 'vehicle_unlocked' | 'mission_completed' | 'boss_defeated' | 'session_ended' | 'retry_selected' | 'rewarded_ad_completed' | 'hints_skipped' | 'perf_sample';
export interface Entry { e: EventName; t: number; d?: Record<string, string | number | boolean> }

/**
 * Anonymous, in-memory only. Nothing leaves the browser unless somebody plugs a sink in,
 * and no sink ships with the game. `window.wreckAnalytics()` prints the session.
 */
export class Analytics {
  readonly log: Entry[] = []; private once = new Set<string>(); private t0 = performance.now();
  sink: ((e: Entry) => void) | null = null;
  track(e: EventName, d?: Entry['d']): void { const x: Entry = { e, t: Math.round(performance.now() - this.t0) / 1000, d }; this.log.push(x); if (this.log.length > 500) this.log.shift(); this.sink?.(x); }
  first(e: EventName, d?: Entry['d']): void { if (this.once.has(e)) return; this.once.add(e); this.track(e, d); }
}
