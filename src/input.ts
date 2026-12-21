import { clamp } from './geo';
import type { Explorer } from './controller';
export const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
export function inputs(player: Explorer, active: () => boolean, reset: () => void, menu: () => void) {
  const keys = new Set<string>(),
    look = new Map<number, { x: number; y: number }>();
  const stick = get('stick'),
    knob = get('knob'),
    run = get('run'),
    view = get('view');
  let joy = -1,
    right = 0,
    forward = 0,
    fast = false;
  function release() {
    joy = -1;
    right = forward = 0;
    knob.style.transform = '';
  }
  function clear() {
    release();
    look.clear();
    keys.clear();
    fast = false;
    run.setAttribute('aria-pressed', 'false');
  }
  run.onclick = () => {
    fast = !fast;
    run.setAttribute('aria-pressed', String(fast));
  };
  function move(e: PointerEvent) {
    if (e.pointerId !== joy || !active()) return;
    const box = stick.getBoundingClientRect(),
      range = box.width * 0.32;
    const x = e.clientX - box.x - box.width / 2,
      y = e.clientY - box.y - box.height / 2,
      n = Math.hypot(x, y);
    const amount = clamp((n / range - 0.09) / 0.91, 0, 1);
    right = (amount * x) / (n || 1);
    forward = (-amount * y) / (n || 1);
    knob.style.transform = 'translate(' + range * right + 'px,' + -range * forward + 'px)';
  }
  stick.onpointerdown = (e) => {
    if (!active() || joy !== -1) return;
    joy = e.pointerId;
    stick.setPointerCapture(joy);
    move(e);
  };
  stick.onpointermove = move;
  stick.onpointerup =
    stick.onpointercancel =
    stick.onlostpointercapture =
      (e) => {
        if (joy === e.pointerId) release();
      };
  view.onpointerdown = (e) => {
    if (!active()) return;
    view.setPointerCapture(e.pointerId);
    look.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  view.onpointermove = (e) => {
    const p = look.get(e.pointerId);
    if (!p || !active()) return;
    const x = e.clientX,
      y = e.clientY;
    if (look.size === 1) {
      const speed = e.pointerType === 'touch' ? 0.007 : 0.005;
      player.rotate((p.x - x) * speed, (y - p.y) * speed * 0.7);
    } else {
      const other = [...look.values()].find((v) => v !== p)!;
      player.dolly((Math.hypot(other.x - p.x, other.y - p.y) - Math.hypot(other.x - x, other.y - y)) * 0.014);
    }
    p.x = x;
    p.y = y;
  };
  view.onpointercancel =
    view.onpointerup =
    view.onlostpointercapture =
      (e) => {
        look.delete(e.pointerId);
      };
  view.onwheel = (e) => {
    e.preventDefault();
    if (active()) player.dolly(clamp(e.deltaY * 0.003, -0.54, 0.54));
  };
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape' && !e.repeat) {
      e.preventDefault();
      menu();
      return;
    }
    if (!active()) return;
    if (e.code === 'KeyR' && !e.repeat) {
      reset();
      return;
    }
    if (/^(Key[WASDQE]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(e.code)) {
      e.preventDefault();
      keys.add(e.code);
    }
  });
  addEventListener('keyup', (e) => keys.delete(e.code));
  addEventListener('blur', clear);
  const any = (...names: string[]) => Number(names.some((name) => keys.has(name)));
  return {
    clear,
    read(dt: number) {
      player.rotate(dt * 1.92 * (any('KeyE') - any('KeyQ')), 0);
      return {
        right: right + any('KeyD', 'ArrowRight') - any('KeyA', 'ArrowLeft'),
        forward: forward + any('KeyW', 'ArrowUp') - any('KeyS', 'ArrowDown'),
        run: fast || !!any('ShiftLeft', 'ShiftRight'),
      };
    },
  };
}
