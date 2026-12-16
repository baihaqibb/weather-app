import clearDay from '../assets/backgrounds/clear-day.webp';
import clearNight from '../assets/backgrounds/clear-night.webp';
import cloudyDay from '../assets/backgrounds/cloudy-day.webp';
import cloudyNight from '../assets/backgrounds/cloudy-night.webp';
import fogDay from '../assets/backgrounds/fog-day.webp';
import fogNight from '../assets/backgrounds/fog-night.webp';
import partlyCloudyDay from '../assets/backgrounds/partly-cloudy-day.webp';
import partlyCloudyNight from '../assets/backgrounds/partly-cloudy-night.webp';
import rainDay from '../assets/backgrounds/rain-day.webp';
import rainNight from '../assets/backgrounds/rain-night.webp';
import snowDay from '../assets/backgrounds/snow-day.webp';
import snowNight from '../assets/backgrounds/snow-night.webp';
import windDay from '../assets/backgrounds/wind-day.webp';
import windNight from '../assets/backgrounds/wind-night.webp';

const BACKGROUNDS = {
  'clear-day': clearDay,
  'clear-night': clearNight,
  'cloudy-day': cloudyDay,
  'cloudy-night': cloudyNight,
  'fog-day': fogDay,
  'fog-night': fogNight,
  'partly-cloudy-day': partlyCloudyDay,
  'partly-cloudy-night': partlyCloudyNight,
  'rain-day': rainDay,
  'rain-night': rainNight,
  'snow-day': snowDay,
  'snow-night': snowNight,
  'wind-day': windDay,
  'wind-night': windNight,
};

export const getBackground = (icon) => {
  icon = icon.replace('-day', '').replace('-night', '');
  const theme =
    document.documentElement.dataset.theme === 'dark' ? 'night' : 'day';
  return BACKGROUNDS[`${icon}-${theme}`];
};
