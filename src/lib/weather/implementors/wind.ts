// 大风动画
import { WeatherImplementor, FrameState, Color, colorToString, rgb, rand, randInt } from '../types';

interface WindLine {
  x: number; y: number; width: number; height: number;
  speed: number; color: Color; scale: number;
  viewWidth: number; viewHeight: number; canvasSize: number;
  maxWidth: number; minWidth: number; maxHeight: number; minHeight: number;
}

function createWind(vw: number, vh: number, color: Color, scale: number, firstTime: boolean): WindLine {
  const cs = Math.sqrt(vw * vw + vh * vh);
  const maxH = 0.007 * cs;
  const minH = 0.005 * cs;
  const speed = (cs / (1000.0 * (0.5 + Math.random()))) * 6.0;
  const w: WindLine = {
    x: 0, y: 0, width: 0, height: 0, speed, color, scale,
    viewWidth: vw, viewHeight: vh, canvasSize: cs,
    maxWidth: maxH * 10, minWidth: minH * 6, maxHeight: maxH, minHeight: minH,
  };
  initWind(w, firstTime);
  return w;
}

function initWind(w: WindLine, firstTime: boolean): void {
  w.y = randInt(0, w.canvasSize);
  w.x = firstTime ? randInt(0, w.canvasSize - w.maxWidth) - w.canvasSize : -w.maxWidth;
  w.width = w.minWidth + Math.random() * (w.maxWidth - w.minWidth);
  w.height = w.minHeight + Math.random() * (w.maxHeight - w.minHeight);
}

export class WindImplementor implements WeatherImplementor {
  private winds: WindLine[] = [];
  private lastRotation3D = 1000;

  constructor(canvasSizes: [number, number], _daytime: boolean) {
    const [vw, vh] = canvasSizes;
    const colors = [rgb(240, 200, 148), rgb(237, 178, 100), rgb(209, 142, 54)];
    const scales = [0.6, 0.8, 1.0];
    for (let i = 0; i < 160; i++) {
      const ci = Math.floor((i * 3) / 160);
      this.winds.push(createWind(vw, vh, colors[ci], scales[ci], true));
    }
  }

  update(state: FrameState): void {
    const dr3d = this.lastRotation3D === 1000 ? 0 : state.rotation3D - this.lastRotation3D;
    for (const w of this.winds) {
      w.x += w.speed * state.interval * (Math.pow(w.scale, 1.5) + 5 * Math.sin((dr3d * Math.PI) / 180) * Math.cos((16 * Math.PI) / 180));
      w.y -= w.speed * state.interval * 5 * Math.sin((dr3d * Math.PI) / 180) * Math.sin((16 * Math.PI) / 180);
      if (w.x >= w.canvasSize) initWind(w, false);
    }
    this.lastRotation3D = state.rotation3D;
  }

  draw(ctx: CanvasRenderingContext2D, state: FrameState): void {
    if (state.scrollRate >= 1) return;
    const [w, h] = state.canvasSizes;
    const { scrollRate, rotation2D } = state;

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(((rotation2D - 16) * Math.PI) / 180);
    ctx.translate(-w / 2, -h / 2);

    for (const wl of this.winds) {
      const x = wl.x - (wl.canvasSize - wl.viewWidth) * 0.5;
      const y = wl.y - (wl.canvasSize - wl.viewHeight) * 0.5;
      ctx.fillStyle = colorToString(wl.color, 1 - scrollRate);
      ctx.fillRect(x, y, wl.width * wl.scale, wl.height * wl.scale);
    }
    ctx.restore();
  }
}
