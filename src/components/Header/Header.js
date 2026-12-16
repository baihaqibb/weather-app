import './Header.css';
import el from '../../utils/createElement.js';
import weatherPartlyCloudy from '../../assets/icons/weather-partly-cloudy.svg';
import magnify from '../../assets/icons/magnify.svg';
import { getData } from '../../utils/view.js';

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

  const handleSearch = () => {
    const location = searchField.value;
    getData(location);
  };
  searchField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSearch();
  });
  searchBtn.addEventListener('click', () => handleSearch());

  return el('header', { classList: ['header'] }, logo, searchbox);
};

export default Header;
