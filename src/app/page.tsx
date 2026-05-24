'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import {
  WeatherKindType,
  weatherList,
  backgroundGradients,
  themeColors,
} from '@/lib/weather/config';
import { createImplementor, DelayRotateController } from '@/lib/weather/factory';
import { WeatherImplementor, FrameState } from '@/lib/weather/types';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [weatherKind, setWeatherKind] = useState<WeatherKindType>('clear');
  const [daytime, setDaytime] = useState(true);
  const [showPanel, setShowPanel] = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  const implementorRef = useRef<WeatherImplementor | null>(null);
  const rotator2DRef = useRef(new DelayRotateController(0));
  const rotator3DRef = useRef(new DelayRotateController(0));
  const lastTimeRef = useRef(-1);
  const rotation2DRef = useRef(0);
  const rotation3DRef = useRef(0);
  const animFrameRef = useRef<number>(0);
  const weatherKindRef = useRef(weatherKind);
  const daytimeRef = useRef(daytime);

  // 保持ref同步
  useEffect(() => { weatherKindRef.current = weatherKind; }, [weatherKind]);
  useEffect(() => { daytimeRef.current = daytime; }, [daytime]);

  // 重建动画实现器
  const rebuildImplementor = useCallback((w: WeatherKindType, d: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const sizes: [number, number] = [rect.width * dpr, rect.height * dpr];
    implementorRef.current = createImplementor(w, d, sizes);
    rotator2DRef.current = new DelayRotateController(rotation2DRef.current);
    rotator3DRef.current = new DelayRotateController(rotation3DRef.current);
    lastTimeRef.current = -1;
  }, []);

  // 初始化canvas和动画
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      rebuildImplementor(weatherKindRef.current, daytimeRef.current);
    };
    resize();
    window.addEventListener('resize', resize);

    // 重力传感器
    const handleOrientation = (e: DeviceOrientationEvent) => {
      const gamma = e.gamma || 0; // 左右倾斜 -90~90
      const beta = e.beta || 0;   // 前后倾斜 -180~180
      rotation2DRef.current = gamma;
      rotation3DRef.current = beta > 90 ? 90 : beta < -90 ? -90 : beta;
    };

    // 鼠标/触摸模拟重力
    const handleMouseMove = (e: MouseEvent | TouchEvent) => {
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      rotation2DRef.current = ((x / window.innerWidth) - 0.5) * 30;
      rotation3DRef.current = ((y / window.innerHeight) - 0.5) * 30;
    };

    // 尝试启用重力传感器
    if (typeof DeviceOrientationEvent !== 'undefined') {
      if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        // iOS 13+ 需要用户授权
        // 我们在用户点击时请求
      } else {
        window.addEventListener('deviceorientation', handleOrientation);
      }
    }
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleMouseMove, { passive: true });

    // 动画循环
    const animate = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx || !implementorRef.current) {
        animFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      const now = performance.now();
      const interval = lastTimeRef.current === -1 ? 0 : Math.min(now - lastTimeRef.current, 50);
      lastTimeRef.current = now;

      const dpr = window.devicePixelRatio || 1;
      const sizes: [number, number] = [canvas.width, canvas.height];

      // 更新旋转控制器
      rotator2DRef.current.update(rotation2DRef.current, interval);
      rotator3DRef.current.update(rotation3DRef.current, interval);

      const state: FrameState = {
        canvasSizes: sizes,
        interval,
        rotation2D: rotator2DRef.current.getRotation(),
        rotation3D: rotator3DRef.current.getRotation(),
        scrollRate: 0,
        daytime: daytimeRef.current,
        weatherKind: weatherKindRef.current,
      };

      implementorRef.current.update(state);

      // 清屏并绘制背景
      const gradient = backgroundGradients[weatherKindRef.current];
      const grad = gradient
        ? daytimeRef.current ? gradient.day : gradient.night
        : { angle: 180, startColor: '#000', endColor: '#111' };

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 绘制渐变背景
      const rad = (grad.angle * Math.PI) / 180;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const len = Math.sqrt(cx * cx + cy * cy);
      const bgGrad = ctx.createLinearGradient(
        cx - Math.sin(rad) * len, cy - Math.cos(rad) * len,
        cx + Math.sin(rad) * len, cy + Math.cos(rad) * len
      );
      bgGrad.addColorStop(0, grad.startColor);
      bgGrad.addColorStop(1, grad.endColor);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 绘制粒子动画
      implementorRef.current.draw(ctx, state);

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('deviceorientation', handleOrientation);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleMouseMove);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [rebuildImplementor]);

  // 切换天气
  const switchWeather = useCallback((kind: WeatherKindType) => {
    if (kind === weatherKindRef.current && daytimeRef.current === daytime) return;
    setTransitioning(true);
    setTimeout(() => {
      setWeatherKind(kind);
      weatherKindRef.current = kind;
      rebuildImplementor(kind, daytime);
      setTimeout(() => setTransitioning(false), 50);
    }, 150);
  }, [daytime, rebuildImplementor]);

  // 切换日夜
  const toggleDayNight = useCallback(() => {
    const newDaytime = !daytime;
    setDaytime(newDaytime);
    daytimeRef.current = newDaytime;
    rebuildImplementor(weatherKind, newDaytime);
  }, [daytime, weatherKind, rebuildImplementor]);

  // 请求iOS重力传感器权限
  const requestGyro = useCallback(async () => {
    if (typeof DeviceOrientationEvent !== 'undefined' &&
        typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const perm = await (DeviceOrientationEvent as any).requestPermission();
        if (perm === 'granted') {
          window.addEventListener('deviceorientation', (e: DeviceOrientationEvent) => {
            rotation2DRef.current = e.gamma || 0;
            rotation3DRef.current = Math.max(-90, Math.min(90, e.beta || 0));
          });
        }
      } catch {}
    }
  }, []);

  const currentGradient = backgroundGradients[weatherKind];
  const currentGrad = currentGradient ? (daytime ? currentGradient.day : currentGradient.night) : { startColor: '#000', endColor: '#111' };

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ background: `linear-gradient(180deg, ${currentGrad.startColor}, ${currentGrad.endColor})` }}>
      {/* Canvas 动画层 */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ transition: 'opacity 0.15s ease', opacity: transitioning ? 0.3 : 1 }}
      />

      {/* 顶部信息 */}
      <div className="absolute top-0 left-0 right-0 z-10 safe-area-top">
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-lg">
              {weatherList.find(w => w.id === weatherKind)?.icon}{' '}
              {daytime
                ? weatherList.find(w => w.id === weatherKind)?.dayLabel
                : weatherList.find(w => w.id === weatherKind)?.nightLabel}
            </h1>
            <p className="text-white/70 text-sm mt-1 drop-shadow">几何天气 · 动态壁纸</p>
          </div>
          <div className="flex items-center gap-2">
            {/* 日夜切换 */}
            <button
              onClick={toggleDayNight}
              className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xl active:scale-90 transition-transform border border-white/20"
              aria-label={daytime ? '切换到夜间' : '切换到日间'}
            >
              {daytime ? '🌙' : '☀️'}
            </button>
            {/* 面板切换 */}
            <button
              onClick={() => setShowPanel(!showPanel)}
              className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xl active:scale-90 transition-transform border border-white/20"
              aria-label="切换面板"
            >
              {showPanel ? '▼' : '▲'}
            </button>
          </div>
        </div>
      </div>

      {/* 底部天气选择面板 */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 transition-transform duration-300 ease-in-out"
        style={{ transform: showPanel ? 'translateY(0)' : 'translateY(100%)' }}
      >
        <div className="bg-black/40 backdrop-blur-xl rounded-t-3xl border-t border-white/10 px-4 pt-4 pb-6 safe-area-bottom">
          {/* 陀螺仪按钮（iOS） */}
          {typeof DeviceOrientationEvent !== 'undefined' &&
           typeof (DeviceOrientationEvent as any).requestPermission === 'function' && (
            <button
              onClick={requestGyro}
              className="w-full mb-3 py-2 rounded-xl bg-white/10 text-white/80 text-sm border border-white/10 active:bg-white/20 transition"
            >
              📱 启用陀螺仪
            </button>
          )}

          <p className="text-white/50 text-xs mb-3 text-center">倾斜设备或滑动鼠标控制动画视差</p>

          {/* 天气网格 */}
          <div className="grid grid-cols-4 gap-2">
            {weatherList.map((w) => (
              <button
                key={w.id}
                onClick={() => switchWeather(w.id)}
                className={`
                  flex flex-col items-center justify-center py-3 rounded-2xl transition-all duration-200
                  active:scale-95 border
                  ${weatherKind === w.id
                    ? 'bg-white/30 border-white/40 shadow-lg'
                    : 'bg-white/10 border-white/5 hover:bg-white/15'}
                `}
              >
                <span className="text-2xl mb-1">{w.icon}</span>
                <span className="text-white text-xs font-medium">{w.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
