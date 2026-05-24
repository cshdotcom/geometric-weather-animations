// 动画粒子基类和工具函数
import { WeatherKindType } from './config';

// 随机数工具
export function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function randInt(min: number, max: number): number {
  return Math.floor(rand(min, max));
}

// 颜色工具
export interface Color {
  r: number;
  g: number;
  b: number;
}

export function rgb(r: number, g: number, b: number): Color {
  return { r, g, b };
}

export function colorToString(c: Color, alpha: number = 1): string {
  return `rgba(${c.r},${c.g},${c.b},${alpha})`;
}

// 动画帧状态
export interface FrameState {
  canvasSizes: [number, number];
  interval: number;
  rotation2D: number;
  rotation3D: number;
  scrollRate: number;
  daytime: boolean;
  weatherKind: WeatherKindType;
}

// 动画实现器接口
export interface WeatherImplementor {
  update(state: FrameState): void;
  draw(ctx: CanvasRenderingContext2D, state: FrameState): void;
}
