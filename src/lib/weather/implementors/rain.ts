// 雨动画 - 雨/雷暴/雨夹雪
import { WeatherImplementor, FrameState, Color, colorToString, rgb, rand, randInt } from '../types';

export const RainType = { RAIN: 1, THUNDERSTORM: 3, SLEET: 4 } as const;
export type RainTypeEnum = (typeof RainType)[keyof typeof RainType];

interface RainDrop {
  x: number; y: number; width: number; height: number;
  speed: number; color: Color; scale: number;
  viewWidth: number; viewHeight: number; canvasSize: number;
  maxWidth: number; minWidth: number; maxHeight: number; minHeight: number;
}

interface ThunderState {
  r: number; g: number; b: number; alpha: number;
  progress: number; duration: number; delay: number;
}

function createRainDrop(vw: number, vh: number, color: Color, scale: number, firstTime: boolean): RainDrop {
  const cs = Math.sqrt(vw * vw + vh * vh);
  const maxW = 0.006 * cs;
  const minW = 0.003 * cs;
  const maxH = maxW * 10;
  const minH = minW * 6;
  const speed = (cs / (1000.0 * (1.75 + Math.random())) * 5.0);

  const d: RainDrop = {
    x: 0, y: 0, width: 0, height: 0, speed, color, scale,
    viewWidth: vw, viewHeight: vh, canvasSize: cs,
    maxWidth: maxW, minWidth: minW, maxHeight: maxH, minHeight: minH,
  };
  initDrop(d, firstTime);
  return d;
}

function initDrop(d: RainDrop, firstTime: boolean): void {
  d.x = randInt(0, d.canvasSize);
  d.y = firstTime ? randInt(0, d.canvasSize - d.maxHeight) - d.canvasSize : -d.maxHeight * (1 + 2 * Math.random());
  d.width = d.minWidth + Math.random() * (d.maxWidth - d.minWidth);
  d.height = d.minHeight + Math.random() * (d.maxHeight - d.minHeight);
}

function moveDrop(d: RainDrop, interval: number, dr3d: number): void {
  d.y += d.speed * interval * (Math.pow(d.scale, 1.5) - 5 * Math.sin((dr3d * Math.PI) / 180) * Math.cos((8 * Math.PI) / 180));
  d.x -= d.speed * interval * 5 * Math.sin((dr3d * Math.PI) / 180) * Math.sin((8 * Math.PI) / 180);
  if (d.y >= d.canvasSize) initDrop(d, false);
}

function createThunder(): ThunderState {
  return { r: 81, g: 67, b: 168, alpha: 0, progress: 0, duration: 300, delay: randInt(3000, 8000) };
}

function updateThunder(t: ThunderState, interval: number): void {
  t.progress += interval;
  if (t.progress > t.duration + t.delay) {
    t.progress = 0;
    t.delay = randInt(3000, 8000);
  }
  if (t.progress < t.duration) {
    const q = t.duration / 4;
    if (t.progress < q) t.alpha = t.progress / q;
    else if (t.progress < 2 * q) t.alpha = 1 - (t.progress - q) / q;
    else if (t.progress < 3 * q) t.alpha = (t.progress - 2 * q) / q;
    else t.alpha = 1 - (t.progress - 3 * q) / q;
  } else {
    t.alpha = 0;
  }
}

export class RainImplementor implements WeatherImplementor {
  private drops: RainDrop[] = [];
  private thunder: ThunderState | null = null;
  private lastRotation3D = 1000;

  constructor(canvasSizes: [number, number], type: RainTypeEnum, daytime: boolean) {
    const [vw, vh] = canvasSizes;
    const count = type === RainType.SLEET ? 45 : 75;
    const colors = (() => {
      switch (type) {
        case RainType.RAIN: return daytime
          ? [rgb(223, 179, 114), rgb(152, 175, 222), rgb(255, 255, 255)]
          : [rgb(182, 142, 82), rgb(88, 92, 113), rgb(255, 255, 255)];
        case RainType.THUNDERSTORM: return daytime
          ? [rgb(182, 142, 82), rgb(108, 85, 146), rgb(255, 255, 255)]
          : [rgb(182, 142, 82), rgb(88, 92, 113), rgb(255, 255, 255)];
        case RainType.SLEET: return daytime
          ? [rgb(128, 197, 255), rgb(185, 222, 255), rgb(255, 255, 255)]
          : [rgb(40, 102, 155), rgb(99, 144, 182), rgb(255, 255, 255)];
      }
    })();
    const scales = [0.6, 0.8, 1.0];
    for (let i = 0; i < count; i++) {
      const ci = Math.floor((i * 3) / count);
      this.drops.push(createRainDrop(vw, vh, colors[ci], scales[ci], true));
    }
    if (type === RainType.THUNDERSTORM) this.thunder = createThunder();
  }

  update(state: FrameState): void {
    const dr3d = this.lastRotation3D === 1000 ? 0 : state.rotation3D - this.lastRotation3D;
    for (const d of this.drops) moveDrop(d, state.interval, dr3d);
    if (this.thunder) updateThunder(this.thunder, state.interval);
    this.lastRotation3D = state.rotation3D;
  }

  draw(ctx: CanvasRenderingContext2D, state: FrameState): void {
    if (state.scrollRate >= 1) return;
    const [w, h] = state.canvasSizes;
    const { scrollRate, rotation2D } = state;

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(((rotation2D + 8) * Math.PI) / 180);
    ctx.translate(-w / 2, -h / 2);

    for (const d of this.drops) {
      const x = d.x - (d.canvasSize - d.viewWidth) * 0.5;
      const y = d.y - (d.canvasSize - d.viewHeight) * 0.5;
      const sw = d.width * d.scale;
      const sh = d.height * d.scale;
      ctx.fillStyle = colorToString(d.color, 1 - scrollRate);
      ctx.beginPath();
      ctx.roundRect(x, y, sw, sh, sw / 2);
      ctx.fill();
    }
    ctx.restore();

    if (this.thunder && this.thunder.alpha > 0) {
      ctx.fillStyle = `rgba(${this.thunder.r},${this.thunder.g},${this.thunder.b},${(1 - scrollRate) * this.thunder.alpha * 0.66})`;
      ctx.fillRect(0, 0, w, h);
    }
  }
}
