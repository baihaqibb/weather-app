import fetchWeatherData from './fetchWeatherData.js';
import { getBackground } from './weatherBackgrounds.js';
import { getWeatherIcon } from './weatherIcons.js';

const subscribers = new Set();
const notify = () => subscribers.forEach((fn) => fn());

let state = { data: null, isLoading: false, errorMsg: '' };

export const getState = () => state;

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
    data.bg = await getBackground(data.icon);
    state.isLoading = false;
    state.data = data;
    notify();
  } catch (e) {
    state.errorMsg = e;
    notify();
  }
};
