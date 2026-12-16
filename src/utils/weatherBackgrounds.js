const BACKGROUNDS = {
  'clear-day': () => import('../assets/backgrounds/clear-day.webp'),
  'clear-night': () => import('../assets/backgrounds/clear-night.webp'),
  'cloudy-day': () => import('../assets/backgrounds/cloudy-day.webp'),
  'cloudy-night': () => import('../assets/backgrounds/cloudy-night.webp'),
  'fog-day': () => import('../assets/backgrounds/fog-day.webp'),
  'fog-night': () => import('../assets/backgrounds/fog-night.webp'),
  'partly-cloudy-day': () =>
    import('../assets/backgrounds/partly-cloudy-day.webp'),
  'partly-cloudy-night': () =>
    import('../assets/backgrounds/partly-cloudy-night.webp'),
  'rain-day': () => import('../assets/backgrounds/rain-day.webp'),
  'rain-night': () => import('../assets/backgrounds/rain-night.webp'),
  'snow-day': () => import('../assets/backgrounds/snow-day.webp'),
  'snow-night': () => import('../assets/backgrounds/snow-night.webp'),
  'wind-day': () => import('../assets/backgrounds/wind-day.webp'),
  'wind-night': () => import('../assets/backgrounds/wind-night.webp'),
};

export const getBackground = async (icon) => {
  icon = icon.replace('-day', '').replace('-night', '');
  const theme =
    document.documentElement.dataset.theme === 'dark' ? 'night' : 'day';
  const bg = await BACKGROUNDS[`${icon}-${theme}`]();
  return bg.default;
};
