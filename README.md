# 几何天气 (GeometricWeather) 动态壁纸动态资源提取

## 项目概述
![image_20260524_103519_714.png](/attachments/67f1b2b0-02d2-4cc3-96f5-a290383da736)
![%E5%BD%95%E5%B1%8F_%E9%80%89%E6%8B%A9%E5%8C%BA%E5%9F%9F_20260524103308.mp4](https://codehub.910500.xyz/cshll/geometric-weather-animations/src/branch/main/%E5%BD%95%E5%B1%8F_%E9%80%89%E6%8B%A9%E5%8C%BA%E5%9F%9F_20260524103308.mp4)

本项目从 [GeometricWeather](https://github.com/WangDaYeeeeee/GeometricWeather) 开源天气应用中提取了所有动态壁纸的动画实现代码和资源配置。

## 架构说明

几何天气的动态壁纸系统采用 **Canvas 2D 粒子动画** 架构，核心流程：

```
WallpaperService (MaterialLiveWallpaperService)
  └─ Engine
       ├─ 背景: Gradient Drawable (XML渐变)
       ├─ 动画: WeatherAnimationImplementor (粒子绘制)
       ├─ 旋转: DelayRotateController (重力传感器缓动)
       └─ 帧率: IntervalComputer (帧间隔计算)
```

**渲染循环**（每帧）：
1. `IntervalComputer.invalidate()` → 计算帧间隔
2. `DelayRotateController.updateRotation()` → 平滑化重力旋转角度
3. `WeatherAnimationImplementor.updateData()` → 更新粒子位置
4. `Drawable.draw(canvas)` → 绘制背景渐变
5. `WeatherAnimationImplementor.draw()` → 绘制前景粒子动画

## 文件清单

### 核心框架
| 文件 | 说明 |
|------|------|
| `WeatherAnimationImplementor.java` | 动画实现器抽象基类 |
| `RotateController.java` | 旋转控制器抽象基类 |
| `DelayRotateController.java` | 延迟旋转控制器（加速度缓动模型） |
| `IntervalComputer.java` | 帧间隔计算器 |
| `WeatherKind.java` | 天气类型常量定义 |
| `WeatherImplementorFactory.java` | 动画实现器工厂（天气→动画映射） |

### 7种动画实现器
| 文件 | 天气类型 | 动画效果 |
|------|---------|---------|
| `implementor/SunImplementor.java` | 晴天日间 | 三层旋转方形光芒（八角星形） |
| `implementor/MeteorShowerImplementor.java` | 晴天夜间 | 15颗流星 + 50颗闪烁星星 |
| `implementor/CloudImplementor.java` | 少云/多云/雾/霾/雷 | 圆形云朵 + 星星 + 闪电闪光 |
| `implementor/RainImplementor.java` | 雨/雷暴/雨夹雪 | 圆角矩形雨丝 + 闪电闪光 |
| `implementor/SnowImplementor.java` | 雪 | 90个圆形雪花飘落 |
| `implementor/HailImplementor.java` | 冰雹 | 51个旋转方形冰雹 |
| `implementor/WindImplementor.java` | 大风 | 160条水平风线 |

### 资源配置
| 文件 | 说明 |
|------|------|
| `background_gradients.json` | 23种天气背景渐变配置（颜色 + 角度） |

## 天气→动画映射表

| 天气 | 日间动画 | 夜间动画 | 日间主题色 | 夜间主题色 |
|------|---------|---------|-----------|-----------|
| CLEAR(晴) | SunImplementor | MeteorShowerImplementor | #FDBC4C | #141C2C |
| CLOUD(少云) | CloudImplementor(TYPE_CLOUD) | 同左+星星 | #00A5D9 | #222D43 |
| CLOUDY(多云) | CloudImplementor(TYPE_CLOUDY) | 同左 | #9DAFC1 | #263238 |
| FOG(雾) | CloudImplementor(TYPE_FOG) | 同左 | #A3AEC2 | #4F5D68 |
| HAZE(霾) | CloudImplementor(TYPE_HAZE) | 同左 | #E1C899 | #6C5C49 |
| HAIL(冰雹) | HailImplementor | 同左 | #68BAFF | #1A5B92 |
| RAINY(雨) | RainImplementor(TYPE_RAIN) | 同左 | #4297E7 | #264E8F |
| SLEET(雨夹雪) | RainImplementor(TYPE_SLEET) | 同左 | #68BAFF | #1A5B92 |
| SNOW(雪) | SnowImplementor | 同左 | #68BAFF | #1A5B92 |
| THUNDER(雷) | CloudImplementor(TYPE_THUNDER) | 同左+闪电 | #B296BD | #231739 |
| THUNDERSTORM(雷暴) | RainImplementor(TYPE_THUNDERSTORM) | 同左+闪电 | #B296BD | #231739 |
| WIND(大风) | WindImplementor | 同左 | #EACDA3 | #958675 |

## 动画技术细节

### 1. 太阳光芒 (SunImplementor)
- **粒子类型**: 3层 × 4个旋转矩形 = 12个矩形
- **旋转速度**: 90°/(3000+1000×i) ms，即 30°/s, 22.5°/s, 18°/s
- **透明度**: 40% → 16% → 8%（由内到外递减）
- **位置**: 画布右上角，受重力偏移

### 2. 流星雨 (MeteorShowerImplementor)
- **流星**: 15颗，60°倾角下落，圆头线段绘制
- **星星**: 50颗，呼吸闪烁（alpha 0.33~1.0），周期 2500~5000ms
- **颜色**: 10种蓝白色系

### 3. 云朵 (CloudImplementor)
- **云朵**: 圆形，呼吸缩放（1.0↔scaleRatio），受重力视差
- **星星**: 50颗（仅少云夜间），呼吸闪烁
- **闪电**: 全屏紫色 RGB(81,67,168)，双脉冲300ms，随机间隔2~7s

### 4. 雨 (RainImplementor)
- **雨丝**: 75条（雨/雷暴）或 45条（雨夹雪）
- **形态**: 圆角矩形，3级缩放(0.6/0.8/1.0)模拟景深
- **风向**: 整体旋转8°
- **闪电**: 同CloudImplementor的Thunder类

### 5. 雪 (SnowImplementor)
- **雪花**: 90个圆形，随机水平速度产生飘动
- **3级缩放**: 0.6/0.8/1.0 模拟近大远小
- **3D效果**: 受重力传感器3D旋转影响下落速度

### 6. 冰雹 (HailImplementor)
- **冰雹**: 51个方形，带自旋
- **运动**: 下落 + 水平漂移 + 自旋
- **3级缩放**: 同上

### 7. 大风 (WindImplementor)
- **风线**: 160条水平矩形
- **方向**: 从左向右，整体旋转-16°
- **夜间**: 透明度降低至33%

### 通用机制
- **重力传感器交互**: 所有动画均响应设备倾斜，产生2D/3D视差
- **DelayRotateController**: 加速度缓动模型，防止旋转跳变
  - 默认加速度: 0.0005625 °/ms²
  - 三阶段: 启动→加速→减速
- **scrollRate**: 滚动进度0~1，动画随滚动淡出
- **Canvas坐标系**: 粒子在扩大画布(canvasSize = √(w²+h²))上运动，再偏移到视图中心

## 原始源码路径

所有代码提取自 GeometricWeather 仓库以下路径：
- `app/src/main/java/wangdaye/com/geometricweather/wallpaper/` — 壁纸服务
- `app/src/main/java/wangdaye/com/geometricweather/theme/weatherView/` — 天气视图框架
- `app/src/main/java/wangdaye/com/geometricweather/theme/weatherView/materialWeatherView/` — Material风格动画
- `app/src/main/java/wangdaye/com/geometricweather/theme/weatherView/materialWeatherView/implementor/` — 7种动画实现器
- `app/src/main/res/drawable/weather_background_*.xml` — 23个背景渐变