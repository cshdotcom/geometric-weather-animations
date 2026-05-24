(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Downloads/geometric-weather-animations/src/lib/weather/config.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// 天气类型常量
__turbopack_context__.s([
    "WeatherKind",
    ()=>WeatherKind,
    "backgroundGradients",
    ()=>backgroundGradients,
    "themeColors",
    ()=>themeColors,
    "weatherList",
    ()=>weatherList
]);
const WeatherKind = {
    CLEAR: 'clear',
    CLOUD: 'cloud',
    CLOUDY: 'cloudy',
    FOG: 'fog',
    HAZE: 'haze',
    HAIL: 'hail',
    RAIN: 'rain',
    SLEET: 'sleet',
    SNOW: 'snow',
    THUNDER: 'thunder',
    THUNDERSTORM: 'thunderstorm',
    WIND: 'wind'
};
const weatherList = [
    {
        id: WeatherKind.CLEAR,
        name: '晴',
        icon: '☀️',
        dayLabel: '晴天日间',
        nightLabel: '晴天夜间'
    },
    {
        id: WeatherKind.CLOUD,
        name: '少云',
        icon: '⛅',
        dayLabel: '少云日间',
        nightLabel: '少云夜间'
    },
    {
        id: WeatherKind.CLOUDY,
        name: '多云',
        icon: '☁️',
        dayLabel: '多云日间',
        nightLabel: '多云夜间'
    },
    {
        id: WeatherKind.FOG,
        name: '雾',
        icon: '🌫️',
        dayLabel: '雾日间',
        nightLabel: '雾夜间'
    },
    {
        id: WeatherKind.HAZE,
        name: '霾',
        icon: '😷',
        dayLabel: '霾日间',
        nightLabel: '霾夜间'
    },
    {
        id: WeatherKind.RAIN,
        name: '雨',
        icon: '🌧️',
        dayLabel: '雨日间',
        nightLabel: '雨夜间'
    },
    {
        id: WeatherKind.SLEET,
        name: '雨夹雪',
        icon: '🌨️',
        dayLabel: '雨夹雪日间',
        nightLabel: '雨夹雪夜间'
    },
    {
        id: WeatherKind.SNOW,
        name: '雪',
        icon: '❄️',
        dayLabel: '雪日间',
        nightLabel: '雪夜间'
    },
    {
        id: WeatherKind.HAIL,
        name: '冰雹',
        icon: '🧊',
        dayLabel: '冰雹日间',
        nightLabel: '冰雹夜间'
    },
    {
        id: WeatherKind.THUNDER,
        name: '雷',
        icon: '⚡',
        dayLabel: '雷日间',
        nightLabel: '雷夜间'
    },
    {
        id: WeatherKind.THUNDERSTORM,
        name: '雷暴',
        icon: '⛈️',
        dayLabel: '雷暴日间',
        nightLabel: '雷暴夜间'
    },
    {
        id: WeatherKind.WIND,
        name: '大风',
        icon: '💨',
        dayLabel: '大风日间',
        nightLabel: '大风夜间'
    }
];
const backgroundGradients = {
    [WeatherKind.CLEAR]: {
        day: {
            angle: 180,
            startColor: '#fdbc4c',
            endColor: '#ff8300'
        },
        night: {
            angle: 180,
            startColor: '#141c2c',
            endColor: '#000000'
        }
    },
    [WeatherKind.CLOUD]: {
        day: {
            angle: 180,
            startColor: '#00a5d9',
            endColor: '#1762ac'
        },
        night: {
            angle: 180,
            startColor: '#222d43',
            endColor: '#080d10'
        }
    },
    [WeatherKind.CLOUDY]: {
        day: {
            angle: 180,
            startColor: '#9DAFC1',
            endColor: '#2d5879'
        },
        night: {
            angle: 180,
            startColor: '#263238',
            endColor: '#080d10'
        }
    },
    [WeatherKind.FOG]: {
        day: {
            angle: 180,
            startColor: '#D7DDE8',
            endColor: '#757F9A'
        },
        night: {
            angle: 180,
            startColor: '#4f5d68',
            endColor: '#1c232d'
        }
    },
    [WeatherKind.HAZE]: {
        day: {
            angle: 180,
            startColor: '#E1C899',
            endColor: '#8CA2A5'
        },
        night: {
            angle: 180,
            startColor: '#6c5c49',
            endColor: '#434343'
        }
    },
    [WeatherKind.RAIN]: {
        day: {
            angle: 180,
            startColor: '#4297e7',
            endColor: '#3a4d80'
        },
        night: {
            angle: 180,
            startColor: '#264e8f',
            endColor: '#252f60'
        }
    },
    [WeatherKind.SLEET]: {
        day: {
            angle: 180,
            startColor: '#68baff',
            endColor: '#0071ff'
        },
        night: {
            angle: 180,
            startColor: '#1a5b92',
            endColor: '#263f56'
        }
    },
    [WeatherKind.SNOW]: {
        day: {
            angle: 180,
            startColor: '#68baff',
            endColor: '#225fb6'
        },
        night: {
            angle: 180,
            startColor: '#1a5b92',
            endColor: '#2c4253'
        }
    },
    [WeatherKind.HAIL]: {
        day: {
            angle: 180,
            startColor: '#68baff',
            endColor: '#225fb6'
        },
        night: {
            angle: 180,
            startColor: '#1a5b92',
            endColor: '#2c4253'
        }
    },
    [WeatherKind.THUNDER]: {
        day: {
            angle: 180,
            startColor: '#B296BD',
            endColor: '#50367F'
        },
        night: {
            angle: 180,
            startColor: '#231739',
            endColor: '#06040a'
        }
    },
    [WeatherKind.THUNDERSTORM]: {
        day: {
            angle: 180,
            startColor: '#B296BD',
            endColor: '#50367F'
        },
        night: {
            angle: 180,
            startColor: '#231739',
            endColor: '#06040a'
        }
    },
    [WeatherKind.WIND]: {
        day: {
            angle: 180,
            startColor: '#eacda3',
            endColor: '#D68E30'
        },
        night: {
            angle: 180,
            startColor: '#958675',
            endColor: '#1E130C'
        }
    }
};
const themeColors = {
    [WeatherKind.CLEAR]: {
        day: '#FDBC4C',
        night: '#141C2C'
    },
    [WeatherKind.CLOUD]: {
        day: '#00A5D9',
        night: '#222D43'
    },
    [WeatherKind.CLOUDY]: {
        day: '#9DAFC1',
        night: '#263238'
    },
    [WeatherKind.FOG]: {
        day: '#A3AEC2',
        night: '#4F5D68'
    },
    [WeatherKind.HAZE]: {
        day: '#E1C899',
        night: '#6C5C49'
    },
    [WeatherKind.RAIN]: {
        day: '#4297E7',
        night: '#264E8F'
    },
    [WeatherKind.SLEET]: {
        day: '#68BAFF',
        night: '#1A5B92'
    },
    [WeatherKind.SNOW]: {
        day: '#68BAFF',
        night: '#1A5B92'
    },
    [WeatherKind.HAIL]: {
        day: '#68BAFF',
        night: '#1A5B92'
    },
    [WeatherKind.THUNDER]: {
        day: '#B296BD',
        night: '#231739'
    },
    [WeatherKind.THUNDERSTORM]: {
        day: '#B296BD',
        night: '#231739'
    },
    [WeatherKind.WIND]: {
        day: '#EACDA3',
        night: '#958675'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/geometric-weather-animations/src/lib/weather/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// 动画粒子基类和工具函数
__turbopack_context__.s([
    "colorToString",
    ()=>colorToString,
    "rand",
    ()=>rand,
    "randInt",
    ()=>randInt,
    "rgb",
    ()=>rgb
]);
function rand(min, max) {
    return min + Math.random() * (max - min);
}
function randInt(min, max) {
    return Math.floor(rand(min, max));
}
function rgb(r, g, b) {
    return {
        r,
        g,
        b
    };
}
function colorToString(c, alpha = 1) {
    return `rgba(${c.r},${c.g},${c.b},${alpha})`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/sun.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SunImplementor",
    ()=>SunImplementor
]);
// 太阳光芒动画 - 晴天日间
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/types.ts [app-client] (ecmascript)");
;
class SunImplementor {
    angles = [
        0,
        0,
        0
    ];
    unitSizes = [
        0,
        0,
        0
    ];
    color = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(253, 84, 17);
    constructor(canvasSizes){
        this.unitSizes[0] = 0.5 * 0.47 * canvasSizes[0];
        this.unitSizes[1] = 1.7794 * this.unitSizes[0];
        this.unitSizes[2] = 3.0594 * this.unitSizes[0];
    }
    update(state) {
        for(let i = 0; i < this.angles.length; i++){
            this.angles[i] = (this.angles[i] + 90.0 / (3000 + 1000 * i) * state.interval) % 90;
        }
    }
    draw(ctx, state) {
        if (state.scrollRate >= 1) return;
        const [w] = state.canvasSizes;
        const { rotation2D, rotation3D, scrollRate } = state;
        const deltaX = Math.sin(rotation2D * Math.PI / 180) * 0.3 * w;
        const deltaY = Math.sin(rotation3D * Math.PI / 180) * -0.3 * w;
        ctx.save();
        ctx.translate(w + deltaX, 0.0333 * w + deltaY);
        const alphas = [
            0.4,
            0.16,
            0.08
        ];
        for(let layer = 0; layer < 3; layer++){
            const alpha = (1 - scrollRate) * alphas[layer];
            ctx.fillStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["colorToString"])(this.color, alpha);
            ctx.save();
            ctx.rotate(this.angles[layer] * Math.PI / 180);
            for(let i = 0; i < 4; i++){
                const s = this.unitSizes[layer];
                ctx.fillRect(-s, -s, s * 2, s * 2);
                ctx.rotate(22.5 * Math.PI / 180);
            }
            ctx.restore();
        }
        ctx.restore();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/meteor-shower.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MeteorShowerImplementor",
    ()=>MeteorShowerImplementor
]);
// 流星雨动画 - 晴天夜间
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/types.ts [app-client] (ecmascript)");
;
const STAR_COLORS = [
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(210, 247, 255),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(208, 233, 255),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(175, 201, 228),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(164, 194, 220),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(97, 171, 220),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(74, 141, 193),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(54, 66, 119),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(34, 48, 74),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(236, 234, 213),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(240, 220, 151)
];
function createMeteor(viewWidth, viewHeight, color, scale, firstTime) {
    const canvasSize = Math.sqrt(viewWidth * viewWidth + viewHeight * viewHeight);
    const width = viewWidth * 0.0088 * scale;
    const speed = viewWidth / 200;
    const maxHeight = 1.1 * viewWidth / Math.cos(60 * Math.PI / 180);
    const minHeight = maxHeight * 0.7;
    const m = {
        x: 0,
        y: 0,
        width,
        height: 0,
        speed,
        color,
        scale,
        viewWidth,
        viewHeight,
        canvasSize,
        maxHeight,
        minHeight
    };
    initMeteor(m, firstTime);
    return m;
}
function initMeteor(m, firstTime) {
    m.x = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, m.canvasSize);
    m.y = firstTime ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, m.canvasSize) - m.maxHeight - m.canvasSize : -m.maxHeight;
    m.height = m.minHeight + Math.random() * (m.maxHeight - m.minHeight);
}
function moveMeteor(m, interval, deltaRotation3D) {
    m.x -= m.speed * interval * 5 * Math.sin(deltaRotation3D * Math.PI / 180) * Math.cos(60 * Math.PI / 180);
    m.y += m.speed * interval * (Math.pow(m.scale, 0.5) - 5 * Math.sin(deltaRotation3D * Math.PI / 180) * Math.sin(60 * Math.PI / 180));
    if (m.y >= m.canvasSize) initMeteor(m, false);
}
function createStar(viewWidth, viewHeight, color) {
    const canvasSize = Math.sqrt(viewWidth * viewWidth + viewHeight * viewHeight);
    const width = 1.0 * canvasSize;
    const height = (canvasSize - viewHeight) * 0.5 + viewWidth * 1.1111;
    const radius = 0.00125 * canvasSize * (0.5 + Math.random());
    return {
        centerX: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, width) - 0.5 * (canvasSize - viewWidth),
        centerY: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, height) - 0.5 * (canvasSize - viewHeight),
        radius: radius * (0.7 + 0.3 * Math.random()),
        color,
        alpha: 0,
        duration: 2500 + Math.random() * 2500,
        progress: 0
    };
}
function shineStar(s, interval) {
    s.progress = (s.progress + interval) % s.duration;
    const half = s.duration * 0.5;
    s.alpha = s.progress < half ? s.progress / half : 1 - (s.progress - half) / half;
    s.alpha = s.alpha * 0.66 + 0.33;
}
class MeteorShowerImplementor {
    meteors = [];
    stars = [];
    lastRotation3D = 1000;
    constructor(canvasSizes){
        const [vw, vh] = canvasSizes;
        for(let i = 0; i < 15; i++){
            this.meteors.push(createMeteor(vw, vh, STAR_COLORS[(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, STAR_COLORS.length)], Math.random(), true));
        }
        for(let i = 0; i < 50; i++){
            this.stars.push(createStar(vw, vh, STAR_COLORS[i % STAR_COLORS.length]));
        }
    }
    update(state) {
        const dr3d = this.lastRotation3D === 1000 ? 0 : state.rotation3D - this.lastRotation3D;
        for (const m of this.meteors)moveMeteor(m, state.interval, dr3d);
        for (const s of this.stars)shineStar(s, state.interval);
        this.lastRotation3D = state.rotation3D;
    }
    draw(ctx, state) {
        if (state.scrollRate >= 1) return;
        const [w, h] = state.canvasSizes;
        const { scrollRate, rotation2D } = state;
        // 绘制星星
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate(rotation2D * Math.PI / 180);
        ctx.translate(-w / 2, -h / 2);
        for (const s of this.stars){
            ctx.fillStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["colorToString"])(s.color, (1 - scrollRate) * s.alpha);
            ctx.beginPath();
            ctx.arc(s.centerX, s.centerY, s.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
        // 绘制流星（60°倾角）
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate((rotation2D + 60) * Math.PI / 180);
        ctx.translate(-w / 2, -h / 2);
        for (const m of this.meteors){
            const x = m.x - (m.canvasSize - m.viewWidth) * 0.5;
            const y = m.y - (m.canvasSize - m.viewHeight) * 0.5;
            ctx.strokeStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["colorToString"])(m.color, 1 - scrollRate);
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/cloud.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CloudImplementor",
    ()=>CloudImplementor,
    "CloudType",
    ()=>CloudType
]);
// 云/雾/霾/雷 动画
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/types.ts [app-client] (ecmascript)");
;
const CloudType = {
    CLOUD: 1,
    CLOUDY: 3,
    THUNDER: 5,
    FOG: 6,
    HAZE: 7
};
function randFactor(from, to) {
    return from + Math.random() * (to - from);
}
function createCloud(cx, cy, radius, scaleRatio, moveFactor, color, alpha, duration) {
    return {
        initCX: cx,
        initCY: cy,
        centerX: cx,
        centerY: cy,
        radius,
        initRadius: radius,
        scaleRatio,
        moveFactor,
        color,
        alpha,
        duration,
        progress: 0
    };
}
function moveCloud(c, interval, rot2d, rot3d) {
    c.centerX = c.initCX + Math.sin(rot2d * Math.PI / 180) * 0.4 * c.radius * c.moveFactor;
    c.centerY = c.initCY - Math.sin(rot3d * Math.PI / 180) * 0.5 * c.radius * c.moveFactor;
    c.progress = (c.progress + interval) % c.duration;
    const half = c.duration * 0.5;
    c.radius = c.progress < half ? c.initRadius * (1 + (c.scaleRatio - 1) * c.progress / half) : c.initRadius * (c.scaleRatio - (c.scaleRatio - 1) * (c.progress - half) / half);
}
function createThunder() {
    const t = {
        r: 81,
        g: 67,
        b: 168,
        alpha: 0,
        progress: 0,
        duration: 300,
        delay: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(2000, 7000)
    };
    return t;
}
function updateThunder(t, interval) {
    t.progress += interval;
    if (t.progress > t.duration + t.delay) {
        t.progress = 0;
        t.delay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(2000, 7000);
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
const STAR_COLORS = [
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(210, 247, 255),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(208, 233, 255),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(175, 201, 228),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(164, 194, 220),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(97, 171, 220),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(74, 141, 193),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(54, 66, 119),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(34, 48, 74),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(236, 234, 213),
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(240, 220, 151)
];
class CloudImplementor {
    clouds = [];
    stars = [];
    thunder = null;
    constructor(canvasSizes, type, daytime){
        const [vw] = canvasSizes;
        if (type === CloudType.FOG || type === CloudType.HAZE) {
            const isFog = type === CloudType.FOG;
            const cloudColors = isFog ? daytime ? [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(113, 125, 160),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(113, 125, 160),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(113, 125, 160)
            ] : [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(85, 99, 110),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(91, 104, 114),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(99, 113, 123)
            ] : daytime ? [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(172, 157, 130),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(172, 157, 130),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(172, 157, 130)
            ] : [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(179, 158, 132),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(179, 158, 132),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(179, 158, 132)
            ];
            const cloudAlphas = isFog ? daytime ? [
                0.1,
                0.1,
                0.1
            ] : [
                0.4,
                0.6,
                0.4
            ] : [
                0.3,
                0.3,
                0.3
            ];
            // 9朵云
            const positions = [
                [
                    1.0699,
                    1.1900 * 0.2286 + 0.11,
                    0.4694 * 0.9,
                    1.1,
                    1.3
                ],
                [
                    0.4866,
                    0.4866 * 0.6064 + 0.085,
                    0.3946 * 0.9,
                    1.1,
                    1.3
                ],
                [
                    0.0351,
                    0.1701 * 1.4327 + 0.11,
                    0.4627 * 0.9,
                    1.1,
                    1.3
                ],
                [
                    0.8831,
                    1.0270 * 0.1671 + 0.07,
                    0.3238 * 0.9,
                    1.15,
                    1.6
                ],
                [
                    0.4663,
                    0.4663 * 0.3520 + 0.050,
                    0.2906 * 0.9,
                    1.15,
                    1.6
                ],
                [
                    0.1229,
                    0.0234 * 5.7648 + 0.07,
                    0.2972 * 0.9,
                    1.15,
                    1.6
                ],
                [
                    0.9250,
                    0.9250 * 0.0249 + 0.15,
                    0.3166,
                    1.15,
                    1.8
                ],
                [
                    0.4694,
                    0.4694 * 0.0489 + 0.15,
                    0.3166,
                    1.15,
                    1.8
                ],
                [
                    0.0250,
                    0.0250 * 0.6820 + 0.15,
                    0.3166,
                    1.15,
                    1.8
                ]
            ];
            const durations = [
                9000,
                10500,
                9000,
                7000,
                8500,
                7000,
                7000,
                8200,
                7700
            ];
            for(let i = 0; i < 9; i++){
                const layer = Math.floor(i / 3);
                this.clouds.push(createCloud(vw * positions[i][0], vw * positions[i][1], vw * positions[i][2], positions[i][3], randFactor(positions[i][4], positions[i][4] + 0.5), cloudColors[layer], cloudAlphas[layer], durations[i]));
            }
        } else if (type === CloudType.CLOUDY || type === CloudType.THUNDER) {
            const cloudColors = type === CloudType.CLOUDY ? daytime ? [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(160, 179, 191),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(160, 179, 191)
            ] : [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(95, 104, 108),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(95, 104, 108)
            ] : daytime ? [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(188, 173, 193),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(188, 173, 193)
            ] : [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(43, 30, 66),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(43, 30, 66)
            ];
            const cloudAlphas = type === CloudType.CLOUDY ? [
                0.3,
                0.3
            ] : daytime ? [
                0.2,
                0.3
            ] : [
                0.8,
                0.8
            ];
            const positions = [
                [
                    1.0699,
                    1.1900 * 0.2286 + 0.11,
                    0.4694 * 0.9,
                    1.1,
                    1.3
                ],
                [
                    0.4866,
                    0.4866 * 0.6064 + 0.085,
                    0.3946 * 0.9,
                    1.1,
                    1.3
                ],
                [
                    0.0351,
                    0.1701 * 1.4327 + 0.11,
                    0.4627 * 0.9,
                    1.1,
                    1.3
                ],
                [
                    0.8831,
                    1.0270 * 0.1671 + 0.07,
                    0.3238 * 0.9,
                    1.15,
                    1.6
                ],
                [
                    0.4663,
                    0.4663 * 0.3520 + 0.050,
                    0.2906 * 0.9,
                    1.15,
                    1.6
                ],
                [
                    0.1229,
                    0.0234 * 5.7648 + 0.07,
                    0.2972 * 0.9,
                    1.15,
                    1.6
                ]
            ];
            const durations = [
                9000,
                10500,
                9000,
                7000,
                8500,
                7000
            ];
            for(let i = 0; i < 6; i++){
                const layer = Math.floor(i / 3);
                this.clouds.push(createCloud(vw * positions[i][0], vw * positions[i][1], vw * positions[i][2], positions[i][3], randFactor(positions[i][4], positions[i][4] + 0.5), cloudColors[layer], cloudAlphas[layer], durations[i]));
            }
        } else {
            // TYPE_CLOUD: 少云
            const cloudColor = daytime ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(203, 245, 255) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(151, 168, 202);
            const alphas = [
                0.4,
                0.1
            ];
            const positions = [
                [
                    0.1529,
                    0.1529 * 0.5568 + 0.050,
                    0.2649,
                    1.2,
                    1.5
                ],
                [
                    0.4793,
                    0.4793 * 0.2185 + 0.050,
                    0.2426,
                    1.2,
                    1.5
                ],
                [
                    0.8531,
                    0.8531 * 0.1286 + 0.050,
                    0.2970,
                    1.2,
                    1.5
                ],
                [
                    0.0551,
                    0.0551 * 2.8600 + 0.050,
                    0.4125,
                    1.15,
                    1.3
                ],
                [
                    0.4928,
                    0.4928 * 0.3897 + 0.050,
                    0.3521,
                    1.15,
                    1.3
                ],
                [
                    1.0499,
                    1.0499 * 0.1875 + 0.050,
                    0.4186,
                    1.15,
                    1.3
                ]
            ];
            const durations = [
                7000,
                8500,
                7050,
                9500,
                10500,
                9000
            ];
            for(let i = 0; i < 6; i++){
                const layer = Math.floor(i / 3);
                this.clouds.push(createCloud(vw * positions[i][0], vw * positions[i][1], vw * positions[i][2], positions[i][3], randFactor(positions[i][4], positions[i][4] + 0.3), cloudColor, alphas[layer], durations[i]));
            }
            // 夜间添加星星
            if (!daytime) {
                const [vw2, vh2] = canvasSizes;
                const canvasSize = Math.sqrt(vw2 * vw2 + vh2 * vh2);
                for(let i = 0; i < 50; i++){
                    const cw = canvasSize;
                    const ch = (canvasSize - vh2) * 0.5 + vw2 * 1.1111;
                    const radius = 0.00125 * canvasSize * (0.5 + Math.random());
                    this.stars.push({
                        centerX: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, cw) - 0.5 * (canvasSize - vw2),
                        centerY: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, ch) - 0.5 * (canvasSize - vh2),
                        radius: radius * (0.7 + 0.3 * Math.random()),
                        color: STAR_COLORS[i % STAR_COLORS.length],
                        alpha: 0,
                        duration: 2500 + Math.random() * 2500,
                        progress: 0
                    });
                }
            }
        }
        if (type === CloudType.THUNDER) {
            this.thunder = createThunder();
        }
    }
    update(state) {
        for (const c of this.clouds)moveCloud(c, state.interval, state.rotation2D, state.rotation3D);
        for (const s of this.stars){
            s.progress = (s.progress + state.interval) % s.duration;
            const half = s.duration * 0.5;
            s.alpha = s.progress < half ? s.progress / half : 1 - (s.progress - half) / half;
        }
        if (this.thunder) updateThunder(this.thunder, state.interval);
    }
    draw(ctx, state) {
        if (state.scrollRate >= 1) return;
        const { scrollRate } = state;
        // 闪电
        if (this.thunder && this.thunder.alpha > 0) {
            ctx.fillStyle = `rgba(${this.thunder.r},${this.thunder.g},${this.thunder.b},${(1 - scrollRate) * this.thunder.alpha * 0.66})`;
            ctx.fillRect(0, 0, state.canvasSizes[0], state.canvasSizes[1]);
        }
        // 星星
        for (const s of this.stars){
            ctx.fillStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["colorToString"])(s.color, (1 - scrollRate) * s.alpha);
            ctx.beginPath();
            ctx.arc(s.centerX, s.centerY, s.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        // 云朵
        for (const c of this.clouds){
            ctx.fillStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["colorToString"])(c.color, (1 - scrollRate) * c.alpha);
            ctx.beginPath();
            ctx.arc(c.centerX, c.centerY, c.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/rain.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RainImplementor",
    ()=>RainImplementor,
    "RainType",
    ()=>RainType
]);
// 雨动画 - 雨/雷暴/雨夹雪
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/types.ts [app-client] (ecmascript)");
;
const RainType = {
    RAIN: 1,
    THUNDERSTORM: 3,
    SLEET: 4
};
function createRainDrop(vw, vh, color, scale, firstTime) {
    const cs = Math.sqrt(vw * vw + vh * vh);
    const maxW = 0.006 * cs;
    const minW = 0.003 * cs;
    const maxH = maxW * 10;
    const minH = minW * 6;
    const speed = cs / (1000.0 * (1.75 + Math.random())) * 5.0;
    const d = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        speed,
        color,
        scale,
        viewWidth: vw,
        viewHeight: vh,
        canvasSize: cs,
        maxWidth: maxW,
        minWidth: minW,
        maxHeight: maxH,
        minHeight: minH
    };
    initDrop(d, firstTime);
    return d;
}
function initDrop(d, firstTime) {
    d.x = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, d.canvasSize);
    d.y = firstTime ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, d.canvasSize - d.maxHeight) - d.canvasSize : -d.maxHeight * (1 + 2 * Math.random());
    d.width = d.minWidth + Math.random() * (d.maxWidth - d.minWidth);
    d.height = d.minHeight + Math.random() * (d.maxHeight - d.minHeight);
}
function moveDrop(d, interval, dr3d) {
    d.y += d.speed * interval * (Math.pow(d.scale, 1.5) - 5 * Math.sin(dr3d * Math.PI / 180) * Math.cos(8 * Math.PI / 180));
    d.x -= d.speed * interval * 5 * Math.sin(dr3d * Math.PI / 180) * Math.sin(8 * Math.PI / 180);
    if (d.y >= d.canvasSize) initDrop(d, false);
}
function createThunder() {
    return {
        r: 81,
        g: 67,
        b: 168,
        alpha: 0,
        progress: 0,
        duration: 300,
        delay: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(3000, 8000)
    };
}
function updateThunder(t, interval) {
    t.progress += interval;
    if (t.progress > t.duration + t.delay) {
        t.progress = 0;
        t.delay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(3000, 8000);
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
class RainImplementor {
    drops = [];
    thunder = null;
    lastRotation3D = 1000;
    constructor(canvasSizes, type, daytime){
        const [vw, vh] = canvasSizes;
        const count = type === RainType.SLEET ? 45 : 75;
        const colors = (()=>{
            switch(type){
                case RainType.RAIN:
                    return daytime ? [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(223, 179, 114),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(152, 175, 222),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(255, 255, 255)
                    ] : [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(182, 142, 82),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(88, 92, 113),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(255, 255, 255)
                    ];
                case RainType.THUNDERSTORM:
                    return daytime ? [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(182, 142, 82),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(108, 85, 146),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(255, 255, 255)
                    ] : [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(182, 142, 82),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(88, 92, 113),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(255, 255, 255)
                    ];
                case RainType.SLEET:
                    return daytime ? [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(128, 197, 255),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(185, 222, 255),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(255, 255, 255)
                    ] : [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(40, 102, 155),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(99, 144, 182),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(255, 255, 255)
                    ];
            }
        })();
        const scales = [
            0.6,
            0.8,
            1.0
        ];
        for(let i = 0; i < count; i++){
            const ci = Math.floor(i * 3 / count);
            this.drops.push(createRainDrop(vw, vh, colors[ci], scales[ci], true));
        }
        if (type === RainType.THUNDERSTORM) this.thunder = createThunder();
    }
    update(state) {
        const dr3d = this.lastRotation3D === 1000 ? 0 : state.rotation3D - this.lastRotation3D;
        for (const d of this.drops)moveDrop(d, state.interval, dr3d);
        if (this.thunder) updateThunder(this.thunder, state.interval);
        this.lastRotation3D = state.rotation3D;
    }
    draw(ctx, state) {
        if (state.scrollRate >= 1) return;
        const [w, h] = state.canvasSizes;
        const { scrollRate, rotation2D } = state;
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate((rotation2D + 8) * Math.PI / 180);
        ctx.translate(-w / 2, -h / 2);
        for (const d of this.drops){
            const x = d.x - (d.canvasSize - d.viewWidth) * 0.5;
            const y = d.y - (d.canvasSize - d.viewHeight) * 0.5;
            const sw = d.width * d.scale;
            const sh = d.height * d.scale;
            ctx.fillStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["colorToString"])(d.color, 1 - scrollRate);
            ctx.beginPath();
            ctx.roundRect(x, y, sw, sh, sw / 2);
            ctx.fill();
        }
        ctx.restore();
        if (this.thunder && this.thunder.alpha > 0) {
            ctx.fillStyle = `rgba(${this.thunder.r},${this.thunder.g},${this.thunder.b},${(1 - scrollRate) * this.thunder.alpha * 0.66})`;
            ctx.fillRect(0, 0, w, h);
        }
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/snow.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SnowImplementor",
    ()=>SnowImplementor
]);
// 雪动画
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/types.ts [app-client] (ecmascript)");
;
function createSnowflake(vw, vh, color, scale, firstTime) {
    const cs = Math.sqrt(vw * vw + vh * vh);
    const radius = cs * (0.005 + Math.random() * 0.007) * scale;
    const speedY = cs / (1000.0 * (2.5 + Math.random())) * 3.0;
    const s = {
        cx: 0,
        cy: 0,
        centerX: 0,
        centerY: 0,
        radius,
        color,
        scale,
        speedX: 0,
        speedY,
        viewWidth: vw,
        viewHeight: vh,
        canvasSize: cs
    };
    initSnow(s, firstTime);
    return s;
}
function initSnow(s, firstTime) {
    s.cx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, s.canvasSize);
    s.cy = firstTime ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, s.canvasSize - s.radius) - s.canvasSize : -s.radius;
    s.speedX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rand"])(-s.speedY, s.speedY);
    computePos(s);
}
function computePos(s) {
    s.centerX = s.cx - (s.canvasSize - s.viewWidth) * 0.5;
    s.centerY = s.cy - (s.canvasSize - s.viewHeight) * 0.5;
}
class SnowImplementor {
    snowflakes = [];
    lastRotation3D = 1000;
    constructor(canvasSizes, daytime){
        const [vw, vh] = canvasSizes;
        const colors = daytime ? [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(128, 197, 255),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(185, 222, 255),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(255, 255, 255)
        ] : [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(40, 102, 155),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(99, 144, 182),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(255, 255, 255)
        ];
        const scales = [
            0.6,
            0.8,
            1.0
        ];
        for(let i = 0; i < 90; i++){
            const ci = Math.floor(i * 3 / 90);
            this.snowflakes.push(createSnowflake(vw, vh, colors[ci], scales[ci], true));
        }
    }
    update(state) {
        const dr3d = this.lastRotation3D === 1000 ? 0 : state.rotation3D - this.lastRotation3D;
        for (const s of this.snowflakes){
            s.cx += s.speedX * state.interval * Math.pow(s.scale, 1.5);
            s.cy += s.speedY * state.interval * (Math.pow(s.scale, 1.5) - 5 * Math.sin(dr3d * Math.PI / 180));
            if (s.centerY >= s.canvasSize) initSnow(s, false);
            else computePos(s);
        }
        this.lastRotation3D = state.rotation3D;
    }
    draw(ctx, state) {
        if (state.scrollRate >= 1) return;
        const [w, h] = state.canvasSizes;
        const { scrollRate, rotation2D } = state;
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate(rotation2D * Math.PI / 180);
        ctx.translate(-w / 2, -h / 2);
        for (const s of this.snowflakes){
            ctx.fillStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["colorToString"])(s.color, 1 - scrollRate);
            ctx.beginPath();
            ctx.arc(s.centerX, s.centerY, s.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/hail.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HailImplementor",
    ()=>HailImplementor
]);
// 冰雹动画
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/types.ts [app-client] (ecmascript)");
;
function createHail(vw, vh, color, scale, firstTime) {
    const cs = Math.sqrt(vw * vw + vh * vh);
    const size = 0.0324 * vw * 0.8;
    const speedY = vw / 200;
    const h = {
        cx: 0,
        cy: 0,
        centerX: 0,
        centerY: 0,
        size,
        rotation: 0,
        speedY,
        speedX: 0,
        speedRotation: 0,
        color,
        scale,
        viewWidth: vw,
        viewHeight: vh,
        canvasSize: cs
    };
    initHail(h, firstTime);
    return h;
}
function initHail(h, firstTime) {
    h.cx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, h.canvasSize);
    h.cy = firstTime ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, h.canvasSize - h.size) - h.canvasSize : -h.size;
    h.rotation = Math.random() * 360;
    h.speedRotation = 360 / 500 * Math.random();
    h.speedX = 0.75 * (Math.random() * h.speedY * (Math.random() > 0.5 ? 1 : -1));
    computePos(h);
}
function computePos(h) {
    h.centerX = h.cx - (h.canvasSize - h.viewWidth) * 0.5;
    h.centerY = h.cy - (h.canvasSize - h.viewHeight) * 0.5;
}
class HailImplementor {
    hails = [];
    lastRotation3D = 1000;
    constructor(canvasSizes, daytime){
        const [vw, vh] = canvasSizes;
        const colors = daytime ? [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(128, 197, 255),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(185, 222, 255),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(255, 255, 255)
        ] : [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(40, 102, 155),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(99, 144, 182),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(255, 255, 255)
        ];
        const scales = [
            0.6,
            0.8,
            1.0
        ];
        for(let i = 0; i < 51; i++){
            const ci = Math.floor(i * 3 / 51);
            this.hails.push(createHail(vw, vh, colors[ci], scales[ci], true));
        }
    }
    update(state) {
        const dr3d = this.lastRotation3D === 1000 ? 0 : state.rotation3D - this.lastRotation3D;
        for (const h of this.hails){
            h.cx += h.speedX * state.interval * Math.pow(h.scale, 1.5);
            h.cy += h.speedY * state.interval * (Math.pow(h.scale, 1.5) - 5 * Math.sin(dr3d * Math.PI / 180));
            h.rotation = (h.rotation + h.speedRotation * state.interval) % 360;
            if (h.cy - h.size >= h.canvasSize) initHail(h, false);
            else computePos(h);
        }
        this.lastRotation3D = state.rotation3D;
    }
    draw(ctx, state) {
        if (state.scrollRate >= 1) return;
        const [w, h] = state.canvasSizes;
        const { scrollRate, rotation2D } = state;
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate(rotation2D * Math.PI / 180);
        ctx.translate(-w / 2, -h / 2);
        for (const hs of this.hails){
            ctx.save();
            ctx.translate(hs.cx, hs.cy);
            ctx.rotate(hs.rotation * Math.PI / 180);
            ctx.fillStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["colorToString"])(hs.color, 1 - scrollRate);
            const s = hs.size * hs.scale;
            ctx.fillRect(-s, -s, s * 2, s * 2);
            ctx.restore();
        }
        ctx.restore();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/wind.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WindImplementor",
    ()=>WindImplementor
]);
// 大风动画
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/types.ts [app-client] (ecmascript)");
;
function createWind(vw, vh, color, scale, firstTime) {
    const cs = Math.sqrt(vw * vw + vh * vh);
    const maxH = 0.007 * cs;
    const minH = 0.005 * cs;
    const speed = cs / (1000.0 * (0.5 + Math.random())) * 6.0;
    const w = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        speed,
        color,
        scale,
        viewWidth: vw,
        viewHeight: vh,
        canvasSize: cs,
        maxWidth: maxH * 10,
        minWidth: minH * 6,
        maxHeight: maxH,
        minHeight: minH
    };
    initWind(w, firstTime);
    return w;
}
function initWind(w, firstTime) {
    w.y = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, w.canvasSize);
    w.x = firstTime ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["randInt"])(0, w.canvasSize - w.maxWidth) - w.canvasSize : -w.maxWidth;
    w.width = w.minWidth + Math.random() * (w.maxWidth - w.minWidth);
    w.height = w.minHeight + Math.random() * (w.maxHeight - w.minHeight);
}
class WindImplementor {
    winds = [];
    lastRotation3D = 1000;
    constructor(canvasSizes, _daytime){
        const [vw, vh] = canvasSizes;
        const colors = [
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(240, 200, 148),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(237, 178, 100),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(209, 142, 54)
        ];
        const scales = [
            0.6,
            0.8,
            1.0
        ];
        for(let i = 0; i < 160; i++){
            const ci = Math.floor(i * 3 / 160);
            this.winds.push(createWind(vw, vh, colors[ci], scales[ci], true));
        }
    }
    update(state) {
        const dr3d = this.lastRotation3D === 1000 ? 0 : state.rotation3D - this.lastRotation3D;
        for (const w of this.winds){
            w.x += w.speed * state.interval * (Math.pow(w.scale, 1.5) + 5 * Math.sin(dr3d * Math.PI / 180) * Math.cos(16 * Math.PI / 180));
            w.y -= w.speed * state.interval * 5 * Math.sin(dr3d * Math.PI / 180) * Math.sin(16 * Math.PI / 180);
            if (w.x >= w.canvasSize) initWind(w, false);
        }
        this.lastRotation3D = state.rotation3D;
    }
    draw(ctx, state) {
        if (state.scrollRate >= 1) return;
        const [w, h] = state.canvasSizes;
        const { scrollRate, rotation2D } = state;
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate((rotation2D - 16) * Math.PI / 180);
        ctx.translate(-w / 2, -h / 2);
        for (const wl of this.winds){
            const x = wl.x - (wl.canvasSize - wl.viewWidth) * 0.5;
            const y = wl.y - (wl.canvasSize - wl.viewHeight) * 0.5;
            ctx.fillStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["colorToString"])(wl.color, 1 - scrollRate);
            ctx.fillRect(x, y, wl.width * wl.scale, wl.height * wl.scale);
        }
        ctx.restore();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/geometric-weather-animations/src/lib/weather/factory.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// 动画工厂 - 根据天气类型创建动画实现器
__turbopack_context__.s([
    "DelayRotateController",
    ()=>DelayRotateController,
    "createImplementor",
    ()=>createImplementor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$sun$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/sun.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$meteor$2d$shower$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/meteor-shower.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/cloud.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$rain$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/rain.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$snow$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/snow.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$hail$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/hail.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$wind$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/implementors/wind.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
function createImplementor(weatherKind, daytime, canvasSizes) {
    switch(weatherKind){
        case 'clear':
            return daytime ? new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$sun$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SunImplementor"](canvasSizes) : new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$meteor$2d$shower$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeteorShowerImplementor"](canvasSizes);
        case 'cloud':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloudImplementor"](canvasSizes, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloudType"].CLOUD, daytime);
        case 'cloudy':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloudImplementor"](canvasSizes, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloudType"].CLOUDY, daytime);
        case 'fog':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloudImplementor"](canvasSizes, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloudType"].FOG, daytime);
        case 'haze':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloudImplementor"](canvasSizes, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloudType"].HAZE, daytime);
        case 'rain':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$rain$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RainImplementor"](canvasSizes, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$rain$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RainType"].RAIN, daytime);
        case 'sleet':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$rain$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RainImplementor"](canvasSizes, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$rain$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RainType"].SLEET, daytime);
        case 'snow':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$snow$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SnowImplementor"](canvasSizes, daytime);
        case 'hail':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$hail$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HailImplementor"](canvasSizes, daytime);
        case 'thunder':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloudImplementor"](canvasSizes, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$cloud$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloudType"].THUNDER, daytime);
        case 'thunderstorm':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$rain$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RainImplementor"](canvasSizes, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$rain$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RainType"].THUNDERSTORM, daytime);
        case 'wind':
            return new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$implementors$2f$wind$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WindImplementor"](canvasSizes, daytime);
        default:
            return null;
    }
}
class DelayRotateController {
    targetRotation = 0;
    currentRotation = 0;
    velocity = 0;
    acceleration = 0;
    static DEFAULT_ABS_ACCELERATION = 90.0 / 200.0 / 800.0;
    constructor(initRotation){
        this.targetRotation = this.scopeRotation(initRotation);
        this.currentRotation = this.targetRotation;
    }
    update(rotation, interval) {
        this.targetRotation = this.scopeRotation(rotation);
        if (this.targetRotation === this.currentRotation) {
            this.acceleration = 0;
            this.velocity = 0;
            return;
        }
        const A = DelayRotateController.DEFAULT_ABS_ACCELERATION;
        let d;
        if (this.velocity === 0 || (this.targetRotation - this.currentRotation) * this.velocity < 0) {
            this.acceleration = (this.targetRotation > this.currentRotation ? 1 : -1) * A;
            d = this.acceleration * interval * interval / 2;
            this.velocity = this.acceleration * interval;
        } else if (this.velocity * this.velocity / (2 * A) < Math.abs(this.targetRotation - this.currentRotation)) {
            this.acceleration = (this.targetRotation > this.currentRotation ? 1 : -1) * A;
            d = this.velocity * interval + this.acceleration * interval * interval / 2;
            this.velocity += this.acceleration * interval;
        } else {
            this.acceleration = (this.targetRotation > this.currentRotation ? -1 : 1) * (this.velocity * this.velocity) / (2 * Math.abs(this.targetRotation - this.currentRotation));
            d = this.velocity * interval + this.acceleration * interval * interval / 2;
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
    getRotation() {
        return this.currentRotation;
    }
    scopeRotation(r) {
        r %= 180;
        if (Math.abs(r) <= 90) return r;
        return r > 0 ? 90 - (r - 90) : -90 - (r + 90);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/geometric-weather-animations/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/geometric-weather-animations/src/lib/weather/factory.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function Home() {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [weatherKind, setWeatherKind] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('clear');
    const [daytime, setDaytime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [showPanel, setShowPanel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [transitioning, setTransitioning] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const implementorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rotator2DRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DelayRotateController"](0));
    const rotator3DRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DelayRotateController"](0));
    const lastTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(-1);
    const rotation2DRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const rotation3DRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const animFrameRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const weatherKindRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(weatherKind);
    const daytimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(daytime);
    // 保持ref同步
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            weatherKindRef.current = weatherKind;
        }
    }["Home.useEffect"], [
        weatherKind
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            daytimeRef.current = daytime;
        }
    }["Home.useEffect"], [
        daytime
    ]);
    // 重建动画实现器
    const rebuildImplementor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[rebuildImplementor]": (w, d)=>{
            const canvas = canvasRef.current;
            if (!canvas) return;
            const rect = canvas.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            const sizes = [
                rect.width * dpr,
                rect.height * dpr
            ];
            implementorRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createImplementor"])(w, d, sizes);
            rotator2DRef.current = new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DelayRotateController"](rotation2DRef.current);
            rotator3DRef.current = new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$factory$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DelayRotateController"](rotation3DRef.current);
            lastTimeRef.current = -1;
        }
    }["Home.useCallback[rebuildImplementor]"], []);
    // 初始化canvas和动画
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            const canvas = canvasRef.current;
            if (!canvas) return;
            const resize = {
                "Home.useEffect.resize": ()=>{
                    const dpr = window.devicePixelRatio || 1;
                    canvas.width = window.innerWidth * dpr;
                    canvas.height = window.innerHeight * dpr;
                    canvas.style.width = window.innerWidth + 'px';
                    canvas.style.height = window.innerHeight + 'px';
                    rebuildImplementor(weatherKindRef.current, daytimeRef.current);
                }
            }["Home.useEffect.resize"];
            resize();
            window.addEventListener('resize', resize);
            // 重力传感器
            const handleOrientation = {
                "Home.useEffect.handleOrientation": (e)=>{
                    const gamma = e.gamma || 0; // 左右倾斜 -90~90
                    const beta = e.beta || 0; // 前后倾斜 -180~180
                    rotation2DRef.current = gamma;
                    rotation3DRef.current = beta > 90 ? 90 : beta < -90 ? -90 : beta;
                }
            }["Home.useEffect.handleOrientation"];
            // 鼠标/触摸模拟重力
            const handleMouseMove = {
                "Home.useEffect.handleMouseMove": (e)=>{
                    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
                    const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
                    rotation2DRef.current = (x / window.innerWidth - 0.5) * 30;
                    rotation3DRef.current = (y / window.innerHeight - 0.5) * 30;
                }
            }["Home.useEffect.handleMouseMove"];
            // 尝试启用重力传感器
            if (typeof DeviceOrientationEvent !== 'undefined') {
                if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                // iOS 13+ 需要用户授权
                // 我们在用户点击时请求
                } else {
                    window.addEventListener('deviceorientation', handleOrientation);
                }
            }
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('touchmove', handleMouseMove, {
                passive: true
            });
            // 动画循环
            const animate = {
                "Home.useEffect.animate": ()=>{
                    const ctx = canvas.getContext('2d');
                    if (!ctx || !implementorRef.current) {
                        animFrameRef.current = requestAnimationFrame(animate);
                        return;
                    }
                    const now = performance.now();
                    const interval = lastTimeRef.current === -1 ? 0 : Math.min(now - lastTimeRef.current, 50);
                    lastTimeRef.current = now;
                    const dpr = window.devicePixelRatio || 1;
                    const sizes = [
                        canvas.width,
                        canvas.height
                    ];
                    // 更新旋转控制器
                    rotator2DRef.current.update(rotation2DRef.current, interval);
                    rotator3DRef.current.update(rotation3DRef.current, interval);
                    const state = {
                        canvasSizes: sizes,
                        interval,
                        rotation2D: rotator2DRef.current.getRotation(),
                        rotation3D: rotator3DRef.current.getRotation(),
                        scrollRate: 0,
                        daytime: daytimeRef.current,
                        weatherKind: weatherKindRef.current
                    };
                    implementorRef.current.update(state);
                    // 清屏并绘制背景
                    const gradient = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["backgroundGradients"][weatherKindRef.current];
                    const grad = gradient ? daytimeRef.current ? gradient.day : gradient.night : {
                        angle: 180,
                        startColor: '#000',
                        endColor: '#111'
                    };
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    // 绘制渐变背景
                    const rad = grad.angle * Math.PI / 180;
                    const cx = canvas.width / 2;
                    const cy = canvas.height / 2;
                    const len = Math.sqrt(cx * cx + cy * cy);
                    const bgGrad = ctx.createLinearGradient(cx - Math.sin(rad) * len, cy - Math.cos(rad) * len, cx + Math.sin(rad) * len, cy + Math.cos(rad) * len);
                    bgGrad.addColorStop(0, grad.startColor);
                    bgGrad.addColorStop(1, grad.endColor);
                    ctx.fillStyle = bgGrad;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    // 绘制粒子动画
                    implementorRef.current.draw(ctx, state);
                    animFrameRef.current = requestAnimationFrame(animate);
                }
            }["Home.useEffect.animate"];
            animFrameRef.current = requestAnimationFrame(animate);
            return ({
                "Home.useEffect": ()=>{
                    window.removeEventListener('resize', resize);
                    window.removeEventListener('deviceorientation', handleOrientation);
                    window.removeEventListener('mousemove', handleMouseMove);
                    window.removeEventListener('touchmove', handleMouseMove);
                    cancelAnimationFrame(animFrameRef.current);
                }
            })["Home.useEffect"];
        }
    }["Home.useEffect"], [
        rebuildImplementor
    ]);
    // 切换天气
    const switchWeather = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[switchWeather]": (kind)=>{
            if (kind === weatherKindRef.current && daytimeRef.current === daytime) return;
            setTransitioning(true);
            setTimeout({
                "Home.useCallback[switchWeather]": ()=>{
                    setWeatherKind(kind);
                    weatherKindRef.current = kind;
                    rebuildImplementor(kind, daytime);
                    setTimeout({
                        "Home.useCallback[switchWeather]": ()=>setTransitioning(false)
                    }["Home.useCallback[switchWeather]"], 50);
                }
            }["Home.useCallback[switchWeather]"], 150);
        }
    }["Home.useCallback[switchWeather]"], [
        daytime,
        rebuildImplementor
    ]);
    // 切换日夜
    const toggleDayNight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[toggleDayNight]": ()=>{
            const newDaytime = !daytime;
            setDaytime(newDaytime);
            daytimeRef.current = newDaytime;
            rebuildImplementor(weatherKind, newDaytime);
        }
    }["Home.useCallback[toggleDayNight]"], [
        daytime,
        weatherKind,
        rebuildImplementor
    ]);
    // 请求iOS重力传感器权限
    const requestGyro = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Home.useCallback[requestGyro]": async ()=>{
            if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
                try {
                    const perm = await DeviceOrientationEvent.requestPermission();
                    if (perm === 'granted') {
                        window.addEventListener('deviceorientation', {
                            "Home.useCallback[requestGyro]": (e)=>{
                                rotation2DRef.current = e.gamma || 0;
                                rotation3DRef.current = Math.max(-90, Math.min(90, e.beta || 0));
                            }
                        }["Home.useCallback[requestGyro]"]);
                    }
                } catch  {}
            }
        }
    }["Home.useCallback[requestGyro]"], []);
    const currentGradient = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["backgroundGradients"][weatherKind];
    const currentGrad = currentGradient ? daytime ? currentGradient.day : currentGradient.night : {
        startColor: '#000',
        endColor: '#111'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 overflow-hidden",
        style: {
            background: `linear-gradient(180deg, ${currentGrad.startColor}, ${currentGrad.endColor})`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "absolute inset-0 w-full h-full",
                style: {
                    transition: 'opacity 0.15s ease',
                    opacity: transitioning ? 0.3 : 1
                }
            }, void 0, false, {
                fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                lineNumber: 203,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 left-0 right-0 z-10 safe-area-top",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between px-5 pt-4 pb-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-2xl font-bold text-white drop-shadow-lg",
                                    children: [
                                        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["weatherList"].find((w)=>w.id === weatherKind)?.icon,
                                        ' ',
                                        daytime ? __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["weatherList"].find((w)=>w.id === weatherKind)?.dayLabel : __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["weatherList"].find((w)=>w.id === weatherKind)?.nightLabel
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                                    lineNumber: 213,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-white/70 text-sm mt-1 drop-shadow",
                                    children: "几何天气 · 动态壁纸"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                                    lineNumber: 219,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                            lineNumber: 212,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: toggleDayNight,
                                    className: "w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xl active:scale-90 transition-transform border border-white/20",
                                    "aria-label": daytime ? '切换到夜间' : '切换到日间',
                                    children: daytime ? '🌙' : '☀️'
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                                    lineNumber: 223,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setShowPanel(!showPanel),
                                    className: "w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xl active:scale-90 transition-transform border border-white/20",
                                    "aria-label": "切换面板",
                                    children: showPanel ? '▼' : '▲'
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                                    lineNumber: 231,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                            lineNumber: 221,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                    lineNumber: 211,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                lineNumber: 210,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-0 left-0 right-0 z-10 transition-transform duration-300 ease-in-out",
                style: {
                    transform: showPanel ? 'translateY(0)' : 'translateY(100%)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-black/40 backdrop-blur-xl rounded-t-3xl border-t border-white/10 px-4 pt-4 pb-6 safe-area-bottom",
                    children: [
                        typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: requestGyro,
                            className: "w-full mb-3 py-2 rounded-xl bg-white/10 text-white/80 text-sm border border-white/10 active:bg-white/20 transition",
                            children: "📱 启用陀螺仪"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                            lineNumber: 251,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-white/50 text-xs mb-3 text-center",
                            children: "倾斜设备或滑动鼠标控制动画视差"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                            lineNumber: 259,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-4 gap-2",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$src$2f$lib$2f$weather$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["weatherList"].map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>switchWeather(w.id),
                                    className: `
                  flex flex-col items-center justify-center py-3 rounded-2xl transition-all duration-200
                  active:scale-95 border
                  ${weatherKind === w.id ? 'bg-white/30 border-white/40 shadow-lg' : 'bg-white/10 border-white/5 hover:bg-white/15'}
                `,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-2xl mb-1",
                                            children: w.icon
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                                            lineNumber: 275,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$geometric$2d$weather$2d$animations$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-white text-xs font-medium",
                                            children: w.name
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                                            lineNumber: 276,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, w.id, true, {
                                    fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                                    lineNumber: 264,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                            lineNumber: 262,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                    lineNumber: 247,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
                lineNumber: 243,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/geometric-weather-animations/src/app/page.tsx",
        lineNumber: 201,
        columnNumber: 5
    }, this);
}
_s(Home, "br0iA1p9+WqoGpnJBdAxbsJGgZY=");
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Downloads_geometric-weather-animations_src_107n26d._.js.map