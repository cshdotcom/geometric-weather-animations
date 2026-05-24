// 雪动画
import { WeatherImplementor, FrameState, Color, colorToString, rgb, rand, randInt } from '../types';

interface Snowflake {
  cx: number; cy: number;
  centerX: number; centerY: number; radius: number;
  color: Color; scale: number;
  speedX: number; speedY: number;
  viewWidth: number; viewHeight: number; canvasSize: number;
}

function createSnowflake(vw: number, vh: number, color: Color, scale: number, firstTime: boolean): Snowflake {
  const cs = Math.sqrt(vw * vw + vh * vh);
  const radius = cs * (0.005 + Math.random() * 0.007) * scale;
  const speedY = (cs / (1000.0 * (2.5 + Math.random()))) * 3.0;
  const s: Snowflake = {
    cx: 0, cy: 0, centerX: 0, centerY: 0,
    radius, color, scale, speedX: 0, speedY,
    viewWidth: vw, viewHeight: vh, canvasSize: cs,
  };
  initSnow(s, firstTime);
  return s;
}

function initSnow(s: Snowflake, firstTime: boolean): void {
  s.cx = randInt(0, s.canvasSize);
  s.cy = firstTime ? randInt(0, s.canvasSize - s.radius) - s.canvasSize : -s.radius;
  s.speedX = rand(-s.speedY, s.speedY);
  computePos(s);
}

function computePos(s: Snowflake): void {
  s.centerX = s.cx - (s.canvasSize - s.viewWidth) * 0.5;
  s.centerY = s.cy - (s.canvasSize - s.viewHeight) * 0.5;
}

export class SnowImplementor implements WeatherImplementor {
  private snowflakes: Snowflake[] = [];
  private lastRotation3D = 1000;

  constructor(canvasSizes: [number, number], daytime: boolean) {
    const [vw, vh] = canvasSizes;
    const colors = daytime
      ? [rgb(128, 197, 255), rgb(185, 222, 255), rgb(255, 255, 255)]
      : [rgb(40, 102, 155), rgb(99, 144, 182), rgb(255, 255, 255)];
    const scales = [0.6, 0.8, 1.0];
    for (let i = 0; i < 90; i++) {
      const ci = Math.floor((i * 3) / 90);
      this.snowflakes.push(createSnowflake(vw, vh, colors[ci], scales[ci], true));
    }
  }

  update(state: FrameState): void {
    const dr3d = this.lastRotation3D === 1000 ? 0 : state.rotation3D - this.lastRotation3D;
    for (const s of this.snowflakes) {
      s.cx += s.speedX * state.interval * Math.pow(s.scale, 1.5);
      s.cy += s.speedY * state.interval * (Math.pow(s.scale, 1.5) - 5 * Math.sin((dr3d * Math.PI) / 180));
      if (s.centerY >= s.canvasSize) initSnow(s, false);
      else computePos(s);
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

    for (const s of this.snowflakes) {
      ctx.fillStyle = colorToString(s.color, 1 - scrollRate);
      ctx.beginPath();
      ctx.arc(s.centerX, s.centerY, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
