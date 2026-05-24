// 天气类型常量
export const WeatherKind = {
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
  WIND: 'wind',
} as const;

export type WeatherKindType = (typeof WeatherKind)[keyof typeof WeatherKind];

// 天气信息
export interface WeatherInfo {
  id: WeatherKindType;
  name: string;
  icon: string;
  dayLabel: string;
  nightLabel: string;
}

export const weatherList: WeatherInfo[] = [
  { id: WeatherKind.CLEAR, name: '晴', icon: '☀️', dayLabel: '晴天日间', nightLabel: '晴天夜间' },
  { id: WeatherKind.CLOUD, name: '少云', icon: '⛅', dayLabel: '少云日间', nightLabel: '少云夜间' },
  { id: WeatherKind.CLOUDY, name: '多云', icon: '☁️', dayLabel: '多云日间', nightLabel: '多云夜间' },
  { id: WeatherKind.FOG, name: '雾', icon: '🌫️', dayLabel: '雾日间', nightLabel: '雾夜间' },
  { id: WeatherKind.HAZE, name: '霾', icon: '😷', dayLabel: '霾日间', nightLabel: '霾夜间' },
  { id: WeatherKind.RAIN, name: '雨', icon: '🌧️', dayLabel: '雨日间', nightLabel: '雨夜间' },
  { id: WeatherKind.SLEET, name: '雨夹雪', icon: '🌨️', dayLabel: '雨夹雪日间', nightLabel: '雨夹雪夜间' },
  { id: WeatherKind.SNOW, name: '雪', icon: '❄️', dayLabel: '雪日间', nightLabel: '雪夜间' },
  { id: WeatherKind.HAIL, name: '冰雹', icon: '🧊', dayLabel: '冰雹日间', nightLabel: '冰雹夜间' },
  { id: WeatherKind.THUNDER, name: '雷', icon: '⚡', dayLabel: '雷日间', nightLabel: '雷夜间' },
  { id: WeatherKind.THUNDERSTORM, name: '雷暴', icon: '⛈️', dayLabel: '雷暴日间', nightLabel: '雷暴夜间' },
  { id: WeatherKind.WIND, name: '大风', icon: '💨', dayLabel: '大风日间', nightLabel: '大风夜间' },
];

// 背景渐变配置
export interface GradientConfig {
  angle: number;
  startColor: string;
  endColor: string;
}

export const backgroundGradients: Record<string, { day: GradientConfig; night: GradientConfig }> = {
  [WeatherKind.CLEAR]: {
    day: { angle: 180, startColor: '#fdbc4c', endColor: '#ff8300' },
    night: { angle: 180, startColor: '#141c2c', endColor: '#000000' },
  },
  [WeatherKind.CLOUD]: {
    day: { angle: 180, startColor: '#00a5d9', endColor: '#1762ac' },
    night: { angle: 180, startColor: '#222d43', endColor: '#080d10' },
  },
  [WeatherKind.CLOUDY]: {
    day: { angle: 180, startColor: '#9DAFC1', endColor: '#2d5879' },
    night: { angle: 180, startColor: '#263238', endColor: '#080d10' },
  },
  [WeatherKind.FOG]: {
    day: { angle: 180, startColor: '#D7DDE8', endColor: '#757F9A' },
    night: { angle: 180, startColor: '#4f5d68', endColor: '#1c232d' },
  },
  [WeatherKind.HAZE]: {
    day: { angle: 180, startColor: '#E1C899', endColor: '#8CA2A5' },
    night: { angle: 180, startColor: '#6c5c49', endColor: '#434343' },
  },
  [WeatherKind.RAIN]: {
    day: { angle: 180, startColor: '#4297e7', endColor: '#3a4d80' },
    night: { angle: 180, startColor: '#264e8f', endColor: '#252f60' },
  },
  [WeatherKind.SLEET]: {
    day: { angle: 180, startColor: '#68baff', endColor: '#0071ff' },
    night: { angle: 180, startColor: '#1a5b92', endColor: '#263f56' },
  },
  [WeatherKind.SNOW]: {
    day: { angle: 180, startColor: '#68baff', endColor: '#225fb6' },
    night: { angle: 180, startColor: '#1a5b92', endColor: '#2c4253' },
  },
  [WeatherKind.HAIL]: {
    day: { angle: 180, startColor: '#68baff', endColor: '#225fb6' },
    night: { angle: 180, startColor: '#1a5b92', endColor: '#2c4253' },
  },
  [WeatherKind.THUNDER]: {
    day: { angle: 180, startColor: '#B296BD', endColor: '#50367F' },
    night: { angle: 180, startColor: '#231739', endColor: '#06040a' },
  },
  [WeatherKind.THUNDERSTORM]: {
    day: { angle: 180, startColor: '#B296BD', endColor: '#50367F' },
    night: { angle: 180, startColor: '#231739', endColor: '#06040a' },
  },
  [WeatherKind.WIND]: {
    day: { angle: 180, startColor: '#eacda3', endColor: '#D68E30' },
    night: { angle: 180, startColor: '#958675', endColor: '#1E130C' },
  },
};

// 主题色
export const themeColors: Record<string, { day: string; night: string }> = {
  [WeatherKind.CLEAR]: { day: '#FDBC4C', night: '#141C2C' },
  [WeatherKind.CLOUD]: { day: '#00A5D9', night: '#222D43' },
  [WeatherKind.CLOUDY]: { day: '#9DAFC1', night: '#263238' },
  [WeatherKind.FOG]: { day: '#A3AEC2', night: '#4F5D68' },
  [WeatherKind.HAZE]: { day: '#E1C899', night: '#6C5C49' },
  [WeatherKind.RAIN]: { day: '#4297E7', night: '#264E8F' },
  [WeatherKind.SLEET]: { day: '#68BAFF', night: '#1A5B92' },
  [WeatherKind.SNOW]: { day: '#68BAFF', night: '#1A5B92' },
  [WeatherKind.HAIL]: { day: '#68BAFF', night: '#1A5B92' },
  [WeatherKind.THUNDER]: { day: '#B296BD', night: '#231739' },
  [WeatherKind.THUNDERSTORM]: { day: '#B296BD', night: '#231739' },
  [WeatherKind.WIND]: { day: '#EACDA3', night: '#958675' },
};
