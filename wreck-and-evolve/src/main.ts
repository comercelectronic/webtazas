import './ui/style.css';
import { Game } from './core/game';
import { detectLang, setLang, tr } from './localization/i18n';
import { createPlatform } from './platform/platform';

const boot = async (): Promise<void> => {
  const cover = document.getElementById('boot')!;
  try {
    const platform = createPlatform(); await platform.init();
    const game = new Game(document.getElementById('c') as HTMLCanvasElement, document.getElementById('ui')!, platform);
    const bar = cover.querySelector('b i') as HTMLElement;
    await game.start((f) => { bar.style.transform = `scaleX(${f})`; });
    (window as unknown as { wreckAnalytics: () => unknown }).wreckAnalytics = () => game.stats.log;
    if (import.meta.env.DEV || new URLSearchParams(location.search).has('debug')) (window as unknown as { game: Game }).game = game;
    requestAnimationFrame(() => { cover.style.opacity = '0'; setTimeout(() => cover.remove(), 380); });
  } catch (e) { console.error(e); setLang(detectLang()); cover.textContent = tr('noWebgl'); cover.style.cssText += ';color:#fff;font:700 20px sans-serif;padding:24px;text-align:center'; }
};
void boot();
