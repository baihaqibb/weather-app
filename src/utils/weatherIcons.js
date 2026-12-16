import weatherCloudy from '../assets/icons/weather-cloudy.svg';
import weatherFog from '../assets/icons/weather-fog.svg';
import weatherNightPartlyCloudy from '../assets/icons/weather-night-partly-cloudy.svg';
import weatherNight from '../assets/icons/weather-night.svg';
import weatherPartlyCloudy from '../assets/icons/weather-partly-cloudy.svg';
import weatherPouring from '../assets/icons/weather-pouring.svg';
import weatherSnowyHeavy from '../assets/icons/weather-snowy-heavy.svg';
import weatherSunny from '../assets/icons/weather-sunny.svg';
import weatherWindy from '../assets/icons/weather-windy.svg';

const ICONS = {
  snow: weatherSnowyHeavy,
  rain: weatherPouring,
  fog: weatherFog,
  wind: weatherWindy,
  cloudy: weatherCloudy,
  'partly-cloudy-day': weatherPartlyCloudy,
  'partly-cloudy-night': weatherNightPartlyCloudy,
  'clear-day': weatherSunny,
  'clear-night': weatherNight,
};

export const getWeatherIcon = (icon) => {
  return ICONS[icon];
};
