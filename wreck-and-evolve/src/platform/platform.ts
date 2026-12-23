import type { Store } from '../save/save';

export type AdResult = 'done' | 'unavailable' | 'error';
export interface Platform {
  readonly name: string;
  /** Rewarded buttons are only drawn while this is true, so there is never a button without effect. */
  readonly rewarded: boolean;
  readonly ownFullscreen: boolean;
  init(): Promise<void>;
  store(): Store | null;
  loaded(): void; gameplay(on: boolean): void; happy(): void;
  /** `onStart` fires when the ad really covers the game. Resolves once, always. */
  ad(kind: 'midgame' | 'rewarded', onStart: () => void): Promise<AdResult>;
  onMute(cb: (muted: boolean) => void): void;
}

const local = (): Store | null => { try { const s = window.localStorage; s.setItem('__w', '1'); s.removeItem('__w'); return s; } catch { return null; } };

export class WebPlatform implements Platform {
  readonly name: string = 'web'; rewarded = false; readonly ownFullscreen: boolean = true;
  async init(): Promise<void> { /* nothing to wait for */ }
  store(): Store | null { return local(); }
  loaded(): void { /* no-op */ } gameplay(_on: boolean): void { /* no-op */ } happy(): void { /* no-op */ }
  async ad(_k: 'midgame' | 'rewarded', _s: () => void): Promise<AdResult> { return 'unavailable'; }
  onMute(_cb: (m: boolean) => void): void { /* no-op */ }
}

/** The slice of the CrazyGames SDK v3 this game uses. */
interface CrazySdk {
  init(): Promise<void>;
  environment: string;
  ad: { requestAd(k: 'midgame' | 'rewarded', cb: { adStarted?: () => void; adFinished?: () => void; adError?: (e: unknown) => void }): void };
  game: { loadingStart(): void; loadingStop(): void; gameplayStart(): void; gameplayStop(): void; happytime(): void; settings?: { muteAudio?: boolean }; addSettingsChangeListener?(cb: (s: { muteAudio?: boolean }) => void): void };
  data?: Store;
}
const SDK_URL = 'https://sdk.crazygames.com/crazygames-sdk-v3.js';
/** Basic Launch does not allow ads. Flip this for Full Launch, once CrazyGames enables monetisation. */
export const ADS_ENABLED = false;

export class CrazyGamesPlatform implements Platform {
  readonly name = 'crazygames'; readonly ownFullscreen = false; rewarded = false;
  private sdk: CrazySdk | null = null; private playing = false; private mute: ((m: boolean) => void) | null = null;
  async init(): Promise<void> {
    const boot = (async () => {
      await new Promise<void>((ok, no) => { const s = document.createElement('script'); s.src = SDK_URL; s.onload = () => ok(); s.onerror = () => no(new Error('sdk blocked')); document.head.append(s); });
      const sdk = (window as unknown as { CrazyGames?: { SDK: CrazySdk } }).CrazyGames?.SDK;
      if (!sdk) throw new Error('sdk missing');
      await sdk.init();
      if (sdk.environment === 'disabled') throw new Error('sdk disabled on this domain');
      this.sdk = sdk; this.rewarded = ADS_ENABLED;
      this.safe(() => sdk.game.loadingStart());
      this.safe(() => sdk.game.addSettingsChangeListener?.((q) => this.mute?.(!!q.muteAudio)));
    })();
    // The game must run even if the SDK never answers.
    await Promise.race([boot.catch((e) => console.info('[platform]', String(e))), new Promise((r) => setTimeout(r, 2500))]);
  }
  private safe(f: () => void): void { try { f(); } catch (e) { console.info('[platform]', String(e)); } }
  store(): Store | null { return this.sdk?.data ?? local(); }
  loaded(): void { this.safe(() => this.sdk?.game.loadingStop()); }
  gameplay(on: boolean): void { if (on === this.playing) return; this.playing = on; this.safe(() => (on ? this.sdk?.game.gameplayStart() : this.sdk?.game.gameplayStop())); }
  happy(): void { this.safe(() => this.sdk?.game.happytime()); }
  onMute(cb: (m: boolean) => void): void { this.mute = cb; if (this.sdk?.game.settings?.muteAudio) cb(true); }
  ad(kind: 'midgame' | 'rewarded', onStart: () => void): Promise<AdResult> {
    const sdk = this.sdk; if (!sdk || !ADS_ENABLED) return Promise.resolve('unavailable');
    return new Promise((res) => {
      let open = true; const end = (r: AdResult): void => { if (open) { open = false; res(r); } };
      try { sdk.ad.requestAd(kind, { adStarted: onStart, adFinished: () => end('done'), adError: () => end('error') }); } catch { end('error'); }
    });
  }
}

/** Development only (`?mockads=1` on the dev server): pretends an ad ran, to exercise pause, mute and rewards. */
export class MockPlatform extends WebPlatform {
  override readonly name = 'mock'; override rewarded = true;
  override async ad(_k: 'midgame' | 'rewarded', onStart: () => void): Promise<AdResult> { onStart(); await new Promise((r) => setTimeout(r, 900)); return new URLSearchParams(location.search).get('mockads') === 'fail' ? 'error' : 'done'; }
}

declare const __PLATFORM__: string;
export const createPlatform = (): Platform => {
  if (import.meta.env.DEV && new URLSearchParams(location.search).has('mockads')) return new MockPlatform();
  return __PLATFORM__ === 'crazygames' ? new CrazyGamesPlatform() : new WebPlatform();
};
