// 动画工厂 - 根据天气类型创建动画实现器
import { WeatherKindType } from './config';
import { WeatherImplementor, FrameState } from './types';
import { SunImplementor } from './implementors/sun';
import { MeteorShowerImplementor } from './implementors/meteor-shower';
import { CloudImplementor, CloudType } from './implementors/cloud';
import { RainImplementor, RainType } from './implementors/rain';
import { SnowImplementor } from './implementors/snow';
import { HailImplementor } from './implementors/hail';
import { WindImplementor } from './implementors/wind';

export function createImplementor(
  weatherKind: WeatherKindType,
  daytime: boolean,
  canvasSizes: [number, number]
): WeatherImplementor | null {
  switch (weatherKind) {
    case 'clear':
      return daytime ? new SunImplementor(canvasSizes) : new MeteorShowerImplementor(canvasSizes);
    case 'cloud':
      return new CloudImplementor(canvasSizes, CloudType.CLOUD, daytime);
    case 'cloudy':
      return new CloudImplementor(canvasSizes, CloudType.CLOUDY, daytime);
    case 'fog':
      return new CloudImplementor(canvasSizes, CloudType.FOG, daytime);
    case 'haze':
      return new CloudImplementor(canvasSizes, CloudType.HAZE, daytime);
    case 'rain':
      return new RainImplementor(canvasSizes, RainType.RAIN, daytime);
    case 'sleet':
      return new RainImplementor(canvasSizes, RainType.SLEET, daytime);
    case 'snow':
      return new SnowImplementor(canvasSizes, daytime);
    case 'hail':
      return new HailImplementor(canvasSizes, daytime);
    case 'thunder':
      return new CloudImplementor(canvasSizes, CloudType.THUNDER, daytime);
    case 'thunderstorm':
      return new RainImplementor(canvasSizes, RainType.THUNDERSTORM, daytime);
    case 'wind':
      return new WindImplementor(canvasSizes, daytime);
    default:
      return null;
  }
}

// 延迟旋转控制器
export class DelayRotateController {
  private targetRotation = 0;
  private currentRotation = 0;
  private velocity = 0;
  private acceleration = 0;
  private static readonly DEFAULT_ABS_ACCELERATION = 90.0 / 200.0 / 800.0;

  constructor(initRotation: number) {
    this.targetRotation = this.scopeRotation(initRotation);
    this.currentRotation = this.targetRotation;
  }

  update(rotation: number, interval: number): void {
    this.targetRotation = this.scopeRotation(rotation);
    if (this.targetRotation === this.currentRotation) {
      this.acceleration = 0;
      this.velocity = 0;
      return;
    }

    const A = DelayRotateController.DEFAULT_ABS_ACCELERATION;
    let d: number;

    if (this.velocity === 0 || (this.targetRotation - this.currentRotation) * this.velocity < 0) {
      this.acceleration = (this.targetRotation > this.currentRotation ? 1 : -1) * A;
      d = (this.acceleration * interval * interval) / 2;
      this.velocity = this.acceleration * interval;
    } else if ((this.velocity * this.velocity) / (2 * A) < Math.abs(this.targetRotation - this.currentRotation)) {
      this.acceleration = (this.targetRotation > this.currentRotation ? 1 : -1) * A;
      d = this.velocity * interval + (this.acceleration * interval * interval) / 2;
      this.velocity += this.acceleration * interval;
    } else {
      this.acceleration = (this.targetRotation > this.currentRotation ? -1 : 1) * (this.velocity * this.velocity) / (2 * Math.abs(this.targetRotation - this.currentRotation));
      d = this.velocity * interval + (this.acceleration * interval * interval) / 2;
      this.velocity += this.acceleration * interval;
    }

    if (Math.abs(d) > Math.abs(this.targetRotation - this.currentRotation)) {
      this.acceleration = 0;
      this.currentRotation = this.targetRotation;
      this.velocity = 0;
    } else {
      this.currentRotation += d;
    }
  }

  getRotation(): number {
    return this.currentRotation;
  }

  private scopeRotation(r: number): number {
    r %= 180;
    if (Math.abs(r) <= 90) return r;
    return r > 0 ? 90 - (r - 90) : -90 - (r + 90);
  }
}
