// 太阳光芒动画 - 晴天日间
import { WeatherImplementor, FrameState, Color, colorToString, rgb } from '../types';

export class SunImplementor implements WeatherImplementor {
  private angles = [0, 0, 0];
  private unitSizes = [0, 0, 0];
  private color: Color = rgb(253, 84, 17);

  constructor(canvasSizes: [number, number]) {
    this.unitSizes[0] = 0.5 * 0.47 * canvasSizes[0];
    this.unitSizes[1] = 1.7794 * this.unitSizes[0];
    this.unitSizes[2] = 3.0594 * this.unitSizes[0];
  }

  update(state: FrameState): void {
    for (let i = 0; i < this.angles.length; i++) {
      this.angles[i] = (this.angles[i] + (90.0 / (3000 + 1000 * i)) * state.interval) % 90;
    }
  }

  draw(ctx: CanvasRenderingContext2D, state: FrameState): void {
    if (state.scrollRate >= 1) return;
    const [w] = state.canvasSizes;
    const { rotation2D, rotation3D, scrollRate } = state;

    const deltaX = Math.sin((rotation2D * Math.PI) / 180) * 0.3 * w;
    const deltaY = Math.sin((rotation3D * Math.PI) / 180) * -0.3 * w;

    ctx.save();
    ctx.translate(w + deltaX, 0.0333 * w + deltaY);

    const alphas = [0.4, 0.16, 0.08];
    for (let layer = 0; layer < 3; layer++) {
      const alpha = (1 - scrollRate) * alphas[layer];
      ctx.fillStyle = colorToString(this.color, alpha);
      ctx.save();
      ctx.rotate((this.angles[layer] * Math.PI) / 180);
      for (let i = 0; i < 4; i++) {
        const s = this.unitSizes[layer];
        ctx.fillRect(-s, -s, s * 2, s * 2);
        ctx.rotate((22.5 * Math.PI) / 180);
      }
      ctx.restore();
    }
    ctx.restore();
  }
}
