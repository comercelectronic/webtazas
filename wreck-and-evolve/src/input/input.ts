import { angDiff, clamp } from '../core/rng';
import type { Input } from '../sim/types';

/** Keyboard uses physical key codes, so WASD is ZQSD on a French keyboard without any setting. */
export class Controls {
  private keys = new Set<string>(); private stick: { id: number; x0: number; y0: number; x: number; y: number } | null = null;
  touchTurbo = false; touchAbility = false; touchRecover = false;
  touch = matchMedia('(pointer: coarse)').matches; moved = false; usedTurbo = false; usedAbility = false;
  sens = 1; autoGas = true; enabled = false;
  onPause: () => void = () => {}; onQuick: (i: number) => void = () => {}; onTouchMode: () => void = () => {};
  private padPrev = 0;

  constructor(area: HTMLElement, private base: HTMLElement, private knob: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code) && this.enabled) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code);
      if (e.code === 'KeyP' || e.code === 'Escape') this.onPause();
      const n = ['Digit1', 'Digit2', 'Digit3'].indexOf(e.code); if (n >= 0 && this.enabled) this.onQuick(n);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.release());
    area.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' || !this.enabled || this.stick) return;
      if (!this.touch) { this.touch = true; this.onTouchMode(); }
      this.stick = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY }; area.setPointerCapture(e.pointerId); this.draw();
    });
    area.addEventListener('pointermove', (e) => {
      const s = this.stick; if (!s || s.id !== e.pointerId) return; s.x = e.clientX; s.y = e.clientY;
      const dx = s.x - s.x0, dy = s.y - s.y0, d = Math.hypot(dx, dy), R = 56; if (d > R * 1.5) { s.x0 = s.x - (dx / d) * R * 1.5; s.y0 = s.y - (dy / d) * R * 1.5; } this.draw();
    });
    const up = (e: PointerEvent): void => { if (this.stick?.id === e.pointerId) { this.stick = null; this.draw(); } };
    area.addEventListener('pointerup', up); area.addEventListener('pointercancel', up); area.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  release(): void { this.keys.clear(); this.stick = null; this.touchTurbo = this.touchAbility = this.touchRecover = false; this.draw(); }
  private draw(): void { const s = this.stick; this.base.classList.toggle('on', !!s); if (!s) return; this.base.style.transform = `translate(${s.x0}px,${s.y0}px)`; const dx = s.x - s.x0, dy = s.y - s.y0, d = Math.hypot(dx, dy) || 1, k = Math.min(1, 56 / d); this.knob.style.transform = `translate(${dx * k}px,${dy * k}px)`; }

  /** camYaw: which way the screen is looking. heading: which way the car is. */
  read(camYaw: number, heading: number, reversing: boolean): Input {
    const k = this.keys, has = (...c: string[]): boolean => c.some((x) => k.has(x));
    // looking along +Z, screen-right is -X: right is a negative turn
    let steer = (has('KeyA', 'ArrowLeft') ? 1 : 0) - (has('KeyD', 'ArrowRight') ? 1 : 0), throttle = (has('KeyW', 'ArrowUp') ? 1 : 0) - (has('KeyS', 'ArrowDown') ? 1 : 0);
    if (throttle < 0 && reversing) steer = -steer * -1;
    let turbo = has('ShiftLeft', 'ShiftRight') || this.touchTurbo, ability = has('Space') || this.touchAbility, recover = has('KeyR') || this.touchRecover;
    if (this.touch && !k.size) {
      const s = this.stick;
      if (s) {
        const dx = s.x - s.x0, dy = s.y - s.y0, d = Math.hypot(dx, dy);
        if (d > 9) { const want = camYaw + Math.atan2(-dx, -dy), a = angDiff(heading, want); steer = clamp(a * 1.9, -1, 1); throttle = clamp(d / 40, 0.35, 1) * (Math.abs(a) > 2 ? 0.5 : 1); } else throttle = this.autoGas ? 0.6 : 0;
      } else if (this.autoGas && this.moved) throttle = 0.55;
    }
    const pad = navigator.getGamepads?.()[0];
    if (pad) {
      const ax = pad.axes[0] ?? 0, gas = pad.buttons[7]?.value ?? 0, brake = pad.buttons[6]?.value ?? 0;
      if (Math.abs(ax) > 0.15) steer = -ax; if (gas > 0.1 || brake > 0.1) throttle = gas - brake; else if (Math.abs(pad.axes[1] ?? 0) > 0.3) throttle = -(pad.axes[1] ?? 0);
      turbo ||= !!pad.buttons[2]?.pressed || !!pad.buttons[5]?.pressed; ability ||= !!pad.buttons[0]?.pressed; recover ||= !!pad.buttons[3]?.pressed;
      const st = pad.buttons[9]?.pressed ? 1 : 0; if (st && !this.padPrev) this.onPause(); this.padPrev = st;
    }
    if (throttle > 0 || steer) this.moved = true; if (turbo) this.usedTurbo = true; if (ability) this.usedAbility = true;
    return { steer: clamp(steer * this.sens, -1, 1), throttle, turbo, ability, recover };
  }
}
