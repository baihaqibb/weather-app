import './Header.css';
import el from '../../utils/createElement.js';
import weatherPartlyCloudy from '../../assets/icons/weather-partly-cloudy.svg';
import magnify from '../../assets/icons/magnify.svg';
import getWeatherData from '../../utils/getWeatherData.js';

const Header = () => {
  const logo = el(
    'div',
    { classList: ['logo'] },
    el('img', {
      classList: ['logo__icon'],
      src: weatherPartlyCloudy,
      alt: 'Logo',
    }),
    el('div', {
      classList: ['logo__text', 'logo__text--primary'],
      text: 'Miaw',
    }),
    el('div', { classList: ['logo__text'], text: 'eather' })
  );
  const searchField = el('input', {
    classList: ['search__control'],
    attr: { type: 'input', placeholder: 'Enter a city name (e.g. Tokyo)' },
  });
  const searchBtn = el(
    'button',
    { classList: ['search__btn'] },
    el('img', { classList: ['search__icon'], src: magnify })
  );

  const searchbox = el(
    'div',
    { classList: ['search'] },
    searchField,
    searchBtn
  );

  searchBtn.addEventListener('click', () => {
    const city = searchField.value;
    getWeatherData(city).then((d) => console.log(d));
  });

  return el('header', { classList: ['header'] }, logo, searchbox);
};

export default Header;
