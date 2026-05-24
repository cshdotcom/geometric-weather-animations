// 云/雾/霾/雷 动画
import { WeatherImplementor, FrameState, Color, colorToString, rgb, rand, randInt } from '../types';

export const CloudType = { CLOUD: 1, CLOUDY: 3, THUNDER: 5, FOG: 6, HAZE: 7 } as const;
export type CloudTypeEnum = (typeof CloudType)[keyof typeof CloudType];

interface Cloud {
  initCX: number; initCY: number;
  centerX: number; centerY: number;
  radius: number; initRadius: number; scaleRatio: number; moveFactor: number;
  color: Color; alpha: number; duration: number; progress: number;
}

interface Star {
  centerX: number; centerY: number; radius: number;
  color: Color; alpha: number; duration: number; progress: number;
}

interface ThunderState {
  r: number; g: number; b: number; alpha: number;
  progress: number; duration: number; delay: number;
}

function randFactor(from: number, to: number): number {
  return from + Math.random() * (to - from);
}

function createCloud(
  cx: number, cy: number, radius: number, scaleRatio: number, moveFactor: number,
  color: Color, alpha: number, duration: number
): Cloud {
  return {
    initCX: cx, initCY: cy, centerX: cx, centerY: cy,
    radius, initRadius: radius, scaleRatio, moveFactor,
    color, alpha, duration, progress: 0,
  };
}

function moveCloud(c: Cloud, interval: number, rot2d: number, rot3d: number): void {
  c.centerX = c.initCX + Math.sin((rot2d * Math.PI) / 180) * 0.4 * c.radius * c.moveFactor;
  c.centerY = c.initCY - Math.sin((rot3d * Math.PI) / 180) * 0.5 * c.radius * c.moveFactor;
  c.progress = (c.progress + interval) % c.duration;
  const half = c.duration * 0.5;
  c.radius = c.progress < half
    ? c.initRadius * (1 + ((c.scaleRatio - 1) * c.progress) / half)
    : c.initRadius * (c.scaleRatio - ((c.scaleRatio - 1) * (c.progress - half)) / half);
}

function createThunder(): ThunderState {
  const t: ThunderState = { r: 81, g: 67, b: 168, alpha: 0, progress: 0, duration: 300, delay: randInt(2000, 7000) };
  return t;
}

function updateThunder(t: ThunderState, interval: number): void {
  t.progress += interval;
  if (t.progress > t.duration + t.delay) {
    t.progress = 0;
    t.delay = randInt(2000, 7000);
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

const STAR_COLORS: Color[] = [
  rgb(210, 247, 255), rgb(208, 233, 255), rgb(175, 201, 228),
  rgb(164, 194, 220), rgb(97, 171, 220), rgb(74, 141, 193),
  rgb(54, 66, 119), rgb(34, 48, 74), rgb(236, 234, 213), rgb(240, 220, 151),
];

export class CloudImplementor implements WeatherImplementor {
  private clouds: Cloud[] = [];
  private stars: Star[] = [];
  private thunder: ThunderState | null = null;

  constructor(canvasSizes: [number, number], type: CloudTypeEnum, daytime: boolean) {
    const [vw] = canvasSizes;

    if (type === CloudType.FOG || type === CloudType.HAZE) {
      const isFog = type === CloudType.FOG;
      const cloudColors = isFog
        ? (daytime ? [rgb(113, 125, 160), rgb(113, 125, 160), rgb(113, 125, 160)]
                   : [rgb(85, 99, 110), rgb(91, 104, 114), rgb(99, 113, 123)])
        : (daytime ? [rgb(172, 157, 130), rgb(172, 157, 130), rgb(172, 157, 130)]
                   : [rgb(179, 158, 132), rgb(179, 158, 132), rgb(179, 158, 132)]);
      const cloudAlphas = isFog
        ? (daytime ? [0.1, 0.1, 0.1] : [0.4, 0.6, 0.4])
        : [0.3, 0.3, 0.3];

      // 9朵云
      const positions = [
        [1.0699, 1.1900 * 0.2286 + 0.11, 0.4694 * 0.9, 1.1, 1.3],
        [0.4866, 0.4866 * 0.6064 + 0.085, 0.3946 * 0.9, 1.1, 1.3],
        [0.0351, 0.1701 * 1.4327 + 0.11, 0.4627 * 0.9, 1.1, 1.3],
        [0.8831, 1.0270 * 0.1671 + 0.07, 0.3238 * 0.9, 1.15, 1.6],
        [0.4663, 0.4663 * 0.3520 + 0.050, 0.2906 * 0.9, 1.15, 1.6],
        [0.1229, 0.0234 * 5.7648 + 0.07, 0.2972 * 0.9, 1.15, 1.6],
        [0.9250, 0.9250 * 0.0249 + 0.15, 0.3166, 1.15, 1.8],
        [0.4694, 0.4694 * 0.0489 + 0.15, 0.3166, 1.15, 1.8],
        [0.0250, 0.0250 * 0.6820 + 0.15, 0.3166, 1.15, 1.8],
      ];
      const durations = [9000, 10500, 9000, 7000, 8500, 7000, 7000, 8200, 7700];
      for (let i = 0; i < 9; i++) {
        const layer = Math.floor(i / 3);
        this.clouds.push(createCloud(
          vw * positions[i][0], vw * positions[i][1], vw * positions[i][2],
          positions[i][3], randFactor(positions[i][4], positions[i][4] + 0.5),
          cloudColors[layer], cloudAlphas[layer], durations[i]
        ));
      }
    } else if (type === CloudType.CLOUDY || type === CloudType.THUNDER) {
      const cloudColors = type === CloudType.CLOUDY
        ? (daytime ? [rgb(160, 179, 191), rgb(160, 179, 191)]
                   : [rgb(95, 104, 108), rgb(95, 104, 108)])
        : (daytime ? [rgb(188, 173, 193), rgb(188, 173, 193)]
                   : [rgb(43, 30, 66), rgb(43, 30, 66)]);
      const cloudAlphas = type === CloudType.CLOUDY
        ? [0.3, 0.3]
        : (daytime ? [0.2, 0.3] : [0.8, 0.8]);

      const positions = [
        [1.0699, 1.1900 * 0.2286 + 0.11, 0.4694 * 0.9, 1.1, 1.3],
        [0.4866, 0.4866 * 0.6064 + 0.085, 0.3946 * 0.9, 1.1, 1.3],
        [0.0351, 0.1701 * 1.4327 + 0.11, 0.4627 * 0.9, 1.1, 1.3],
        [0.8831, 1.0270 * 0.1671 + 0.07, 0.3238 * 0.9, 1.15, 1.6],
        [0.4663, 0.4663 * 0.3520 + 0.050, 0.2906 * 0.9, 1.15, 1.6],
        [0.1229, 0.0234 * 5.7648 + 0.07, 0.2972 * 0.9, 1.15, 1.6],
      ];
      const durations = [9000, 10500, 9000, 7000, 8500, 7000];
      for (let i = 0; i < 6; i++) {
        const layer = Math.floor(i / 3);
        this.clouds.push(createCloud(
          vw * positions[i][0], vw * positions[i][1], vw * positions[i][2],
          positions[i][3], randFactor(positions[i][4], positions[i][4] + 0.5),
          cloudColors[layer], cloudAlphas[layer], durations[i]
        ));
      }
    } else {
      // TYPE_CLOUD: 少云
      const cloudColor = daytime ? rgb(203, 245, 255) : rgb(151, 168, 202);
      const alphas = [0.4, 0.1];
      const positions = [
        [0.1529, 0.1529 * 0.5568 + 0.050, 0.2649, 1.2, 1.5],
        [0.4793, 0.4793 * 0.2185 + 0.050, 0.2426, 1.2, 1.5],
        [0.8531, 0.8531 * 0.1286 + 0.050, 0.2970, 1.2, 1.5],
        [0.0551, 0.0551 * 2.8600 + 0.050, 0.4125, 1.15, 1.3],
        [0.4928, 0.4928 * 0.3897 + 0.050, 0.3521, 1.15, 1.3],
        [1.0499, 1.0499 * 0.1875 + 0.050, 0.4186, 1.15, 1.3],
      ];
      const durations = [7000, 8500, 7050, 9500, 10500, 9000];
      for (let i = 0; i < 6; i++) {
        const layer = Math.floor(i / 3);
        this.clouds.push(createCloud(
          vw * positions[i][0], vw * positions[i][1], vw * positions[i][2],
          positions[i][3], randFactor(positions[i][4], positions[i][4] + 0.3),
          cloudColor, alphas[layer], durations[i]
        ));
      }

      // 夜间添加星星
      if (!daytime) {
        const [vw2, vh2] = canvasSizes;
        const canvasSize = Math.sqrt(vw2 * vw2 + vh2 * vh2);
        for (let i = 0; i < 50; i++) {
          const cw = canvasSize;
          const ch = (canvasSize - vh2) * 0.5 + vw2 * 1.1111;
          const radius = 0.00125 * canvasSize * (0.5 + Math.random());
          this.stars.push({
            centerX: randInt(0, cw) - 0.5 * (canvasSize - vw2),
            centerY: randInt(0, ch) - 0.5 * (canvasSize - vh2),
            radius: radius * (0.7 + 0.3 * Math.random()),
            color: STAR_COLORS[i % STAR_COLORS.length],
            alpha: 0, duration: 2500 + Math.random() * 2500, progress: 0,
          });
        }
      }
    }

    if (type === CloudType.THUNDER) {
      this.thunder = createThunder();
    }
  }

  update(state: FrameState): void {
    for (const c of this.clouds) moveCloud(c, state.interval, state.rotation2D, state.rotation3D);
    for (const s of this.stars) {
      s.progress = (s.progress + state.interval) % s.duration;
      const half = s.duration * 0.5;
      s.alpha = s.progress < half ? s.progress / half : 1 - (s.progress - half) / half;
    }
    if (this.thunder) updateThunder(this.thunder, state.interval);
  }

  draw(ctx: CanvasRenderingContext2D, state: FrameState): void {
    if (state.scrollRate >= 1) return;
    const { scrollRate } = state;

    // 闪电
    if (this.thunder && this.thunder.alpha > 0) {
      ctx.fillStyle = `rgba(${this.thunder.r},${this.thunder.g},${this.thunder.b},${(1 - scrollRate) * this.thunder.alpha * 0.66})`;
      ctx.fillRect(0, 0, state.canvasSizes[0], state.canvasSizes[1]);
    }

    // 星星
    for (const s of this.stars) {
      ctx.fillStyle = colorToString(s.color, (1 - scrollRate) * s.alpha);
      ctx.beginPath();
      ctx.arc(s.centerX, s.centerY, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 云朵
    for (const c of this.clouds) {
      ctx.fillStyle = colorToString(c.color, (1 - scrollRate) * c.alpha);
      ctx.beginPath();
      ctx.arc(c.centerX, c.centerY, c.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
