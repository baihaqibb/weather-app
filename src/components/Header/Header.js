import './Header.css';
import el from '../../utils/createElement.js';
import weatherPartlyCloudy from '../../assets/icons/weather-partly-cloudy.svg';
import magnify from '../../assets/icons/magnify.svg';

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
  const searchbox = el(
    'div',
    { classList: ['search'] },
    el('input', {
      classList: ['search__control'],
      attr: { type: 'input', placeholder: 'Enter a city name (e.g. Tokyo)' },
    }),
    el(
      'button',
      { classList: ['search__btn'] },
      el('img', { classList: ['search__icon'], src: magnify })
    )
  );

  return el('header', { classList: ['header'] }, logo, searchbox);
};

export default Header;
