// 流星雨动画 - 晴天夜间
import { WeatherImplementor, FrameState, Color, colorToString, rgb, rand, randInt } from '../types';

const STAR_COLORS: Color[] = [
  rgb(210, 247, 255), rgb(208, 233, 255), rgb(175, 201, 228),
  rgb(164, 194, 220), rgb(97, 171, 220), rgb(74, 141, 193),
  rgb(54, 66, 119), rgb(34, 48, 74), rgb(236, 234, 213), rgb(240, 220, 151),
];

interface Meteor {
  x: number; y: number; width: number; height: number;
  speed: number; color: Color; scale: number;
  viewWidth: number; viewHeight: number; canvasSize: number;
  maxHeight: number; minHeight: number;
}

interface Star {
  centerX: number; centerY: number; radius: number;
  color: Color; alpha: number; duration: number; progress: number;
}

function createMeteor(viewWidth: number, viewHeight: number, color: Color, scale: number, firstTime: boolean): Meteor {
  const canvasSize = Math.sqrt(viewWidth * viewWidth + viewHeight * viewHeight);
  const width = viewWidth * 0.0088 * scale;
  const speed = viewWidth / 200;
  const maxHeight = 1.1 * viewWidth / Math.cos(60 * Math.PI / 180);
  const minHeight = maxHeight * 0.7;

  const m: Meteor = {
    x: 0, y: 0, width, height: 0, speed, color, scale,
    viewWidth, viewHeight, canvasSize, maxHeight, minHeight,
  };
  initMeteor(m, firstTime);
  return m;
}

function initMeteor(m: Meteor, firstTime: boolean): void {
  m.x = randInt(0, m.canvasSize);
  m.y = firstTime ? randInt(0, m.canvasSize) - m.maxHeight - m.canvasSize : -m.maxHeight;
  m.height = m.minHeight + Math.random() * (m.maxHeight - m.minHeight);
}

function moveMeteor(m: Meteor, interval: number, deltaRotation3D: number): void {
  m.x -= m.speed * interval * 5 * Math.sin((deltaRotation3D * Math.PI) / 180) * Math.cos((60 * Math.PI) / 180);
  m.y += m.speed * interval * (Math.pow(m.scale, 0.5) - 5 * Math.sin((deltaRotation3D * Math.PI) / 180) * Math.sin((60 * Math.PI) / 180));
  if (m.y >= m.canvasSize) initMeteor(m, false);
}

function createStar(viewWidth: number, viewHeight: number, color: Color): Star {
  const canvasSize = Math.sqrt(viewWidth * viewWidth + viewHeight * viewHeight);
  const width = 1.0 * canvasSize;
  const height = (canvasSize - viewHeight) * 0.5 + viewWidth * 1.1111;
  const radius = 0.00125 * canvasSize * (0.5 + Math.random());
  return {
    centerX: randInt(0, width) - 0.5 * (canvasSize - viewWidth),
    centerY: randInt(0, height) - 0.5 * (canvasSize - viewHeight),
    radius: radius * (0.7 + 0.3 * Math.random()),
    color, alpha: 0, duration: 2500 + Math.random() * 2500, progress: 0,
  };
}

function shineStar(s: Star, interval: number): void {
  s.progress = (s.progress + interval) % s.duration;
  const half = s.duration * 0.5;
  s.alpha = s.progress < half
    ? s.progress / half
    : 1 - (s.progress - half) / half;
  s.alpha = s.alpha * 0.66 + 0.33;
}

export class MeteorShowerImplementor implements WeatherImplementor {
  private meteors: Meteor[] = [];
  private stars: Star[] = [];
  private lastRotation3D = 1000;

  constructor(canvasSizes: [number, number]) {
    const [vw, vh] = canvasSizes;
    for (let i = 0; i < 15; i++) {
      this.meteors.push(createMeteor(vw, vh, STAR_COLORS[randInt(0, STAR_COLORS.length)], Math.random(), true));
    }
    for (let i = 0; i < 50; i++) {
      this.stars.push(createStar(vw, vh, STAR_COLORS[i % STAR_COLORS.length]));
    }
  }

  update(state: FrameState): void {
    const dr3d = this.lastRotation3D === 1000 ? 0 : state.rotation3D - this.lastRotation3D;
    for (const m of this.meteors) moveMeteor(m, state.interval, dr3d);
    for (const s of this.stars) shineStar(s, state.interval);
    this.lastRotation3D = state.rotation3D;
  }

  draw(ctx: CanvasRenderingContext2D, state: FrameState): void {
    if (state.scrollRate >= 1) return;
    const [w, h] = state.canvasSizes;
    const { scrollRate, rotation2D } = state;

    // 绘制星星
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate((rotation2D * Math.PI) / 180);
    ctx.translate(-w / 2, -h / 2);
    for (const s of this.stars) {
      ctx.fillStyle = colorToString(s.color, (1 - scrollRate) * s.alpha);
      ctx.beginPath();
      ctx.arc(s.centerX, s.centerY, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 绘制流星（60°倾角）
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(((rotation2D + 60) * Math.PI) / 180);
    ctx.translate(-w / 2, -h / 2);
    for (const m of this.meteors) {
      const x = m.x - (m.canvasSize - m.viewWidth) * 0.5;
      const y = m.y - (m.canvasSize - m.viewHeight) * 0.5;
      ctx.strokeStyle = colorToString(m.color, 1 - scrollRate);
      ctx.lineWidth = m.width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + m.width / 2, y);
      ctx.lineTo(x + m.width / 2, y + m.height);
      ctx.stroke();
    }
    ctx.restore();
  }
}
