const ICONS = {
  snow: () => import('../assets/icons/weather-snowy-heavy.svg'),
  rain: () => import('../assets/icons/weather-pouring.svg'),
  fog: () => import('../assets/icons/weather-fog.svg'),
  wind: () => import('../assets/icons/weather-windy.svg'),
  cloudy: () => import('../assets/icons/weather-cloudy.svg'),
  'partly-cloudy-day': () =>
    import('../assets/icons/weather-partly-cloudy.svg'),
  'partly-cloudy-night': () =>
    import('../assets/icons/weather-night-partly-cloudy.svg'),
  'clear-day': () => import('../assets/icons/weather-sunny.svg'),
  'clear-night': () => import('../assets/icons/weather-night.svg'),
};

export const getWeatherIcon = async (icon) => {
  const i = await ICONS[icon]();
  return i.default;
};
