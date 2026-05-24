// 冰雹动画
import { WeatherImplementor, FrameState, Color, colorToString, rgb, rand, randInt } from '../types';

interface HailStone {
  cx: number; cy: number;
  centerX: number; centerY: number; size: number; rotation: number;
  speedY: number; speedX: number; speedRotation: number;
  color: Color; scale: number;
  viewWidth: number; viewHeight: number; canvasSize: number;
}

function createHail(vw: number, vh: number, color: Color, scale: number, firstTime: boolean): HailStone {
  const cs = Math.sqrt(vw * vw + vh * vh);
  const size = 0.0324 * vw * 0.8;
  const speedY = vw / 200;
  const h: HailStone = {
    cx: 0, cy: 0, centerX: 0, centerY: 0, size, rotation: 0,
    speedY, speedX: 0, speedRotation: 0, color, scale,
    viewWidth: vw, viewHeight: vh, canvasSize: cs,
  };
  initHail(h, firstTime);
  return h;
}

function initHail(h: HailStone, firstTime: boolean): void {
  h.cx = randInt(0, h.canvasSize);
  h.cy = firstTime ? randInt(0, h.canvasSize - h.size) - h.canvasSize : -h.size;
  h.rotation = Math.random() * 360;
  h.speedRotation = (360 / 500) * Math.random();
  h.speedX = 0.75 * (Math.random() * h.speedY * (Math.random() > 0.5 ? 1 : -1));
  computePos(h);
}

function computePos(h: HailStone): void {
  h.centerX = h.cx - (h.canvasSize - h.viewWidth) * 0.5;
  h.centerY = h.cy - (h.canvasSize - h.viewHeight) * 0.5;
}

export class HailImplementor implements WeatherImplementor {
  private hails: HailStone[] = [];
  private lastRotation3D = 1000;

  constructor(canvasSizes: [number, number], daytime: boolean) {
    const [vw, vh] = canvasSizes;
    const colors = daytime
      ? [rgb(128, 197, 255), rgb(185, 222, 255), rgb(255, 255, 255)]
      : [rgb(40, 102, 155), rgb(99, 144, 182), rgb(255, 255, 255)];
    const scales = [0.6, 0.8, 1.0];
    for (let i = 0; i < 51; i++) {
      const ci = Math.floor((i * 3) / 51);
      this.hails.push(createHail(vw, vh, colors[ci], scales[ci], true));
    }
  }

  update(state: FrameState): void {
    const dr3d = this.lastRotation3D === 1000 ? 0 : state.rotation3D - this.lastRotation3D;
    for (const h of this.hails) {
      h.cx += h.speedX * state.interval * Math.pow(h.scale, 1.5);
      h.cy += h.speedY * state.interval * (Math.pow(h.scale, 1.5) - 5 * Math.sin((dr3d * Math.PI) / 180));
      h.rotation = (h.rotation + h.speedRotation * state.interval) % 360;
      if (h.cy - h.size >= h.canvasSize) initHail(h, false);
      else computePos(h);
    }
    this.lastRotation3D = state.rotation3D;
  }

  draw(ctx: CanvasRenderingContext2D, state: FrameState): void {
    if (state.scrollRate >= 1) return;
    const [w, h] = state.canvasSizes;
    const { scrollRate, rotation2D } = state;

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate((rotation2D * Math.PI) / 180);
    ctx.translate(-w / 2, -h / 2);

    for (const hs of this.hails) {
      ctx.save();
      ctx.translate(hs.cx, hs.cy);
      ctx.rotate((hs.rotation * Math.PI) / 180);
      ctx.fillStyle = colorToString(hs.color, 1 - scrollRate);
      const s = hs.size * hs.scale;
      ctx.fillRect(-s, -s, s * 2, s * 2);
      ctx.restore();
    }
    ctx.restore();
  }
}
