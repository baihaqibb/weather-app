import fetchWeatherData from './fetchWeatherData.js';
import { getBackground } from './weatherBackgrounds.js';
import { getWeatherIcon } from './weatherIcons.js';

const subscribers = new Set();
const notify = () => subscribers.forEach((fn) => fn());

const state = { data: null, isLoading: false, errorMsg: '' };

const settings = {
  theme: localStorage.getItem('theme'),
  unit: localStorage.getItem('unit'),
};

export const getState = () => state;
export const getSettings = () => {
  if (!localStorage.getItem('theme'))
    setSettings(
      'theme',
      matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    );
  if (!localStorage.getItem('unit')) setSettings('unit', 'metric');
  return settings;
};

export const subscribe = (fn) => {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
};

export const getData = async (location) => {
  try {
    state.isLoading = true;
    state.errorMsg = '';
    notify();
    const data = await fetchWeatherData(location);
    data.weatherIcon = await getWeatherIcon(data.icon);
    data.bg = {
      light: await getBackground(data.icon, 'light'),
      dark: await getBackground(data.icon, 'dark'),
    };
    state.isLoading = false;
    state.data = data;
    notify();
  } catch (e) {
    state.errorMsg = e;
    notify();
  }
};

export const setSettings = (key, val) => {
  settings[key] = val;
  localStorage.setItem(key, val);
  if (key === 'theme') document.documentElement.dataset.theme = val;
  notify();
};
