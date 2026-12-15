import './Content.css';
import el from '../../utils/createElement.js';
import { ICONS as icon } from '../../utils/weatherIcons.js';
import thermometer from '../../assets/icons/thermometer.svg';
import waterOutline from '../../assets/icons/water-outline.svg';
import windsock from '../../assets/icons/windsock.svg';

const Content = ({ data } = {}) => {
  if (!data) {
    return NoDataPanel();
  }
  const formattedData = {
    location: data.resolvedAddress,
    icon: data.currentConditions.icon,
    conditions: data.currentConditions.conditions,
    feelslike: data.currentConditions.feelslike,
    humidity: data.currentConditions.humidity,
    windspeed: data.currentConditions.windspeed,
  };
  return Panel(formattedData);
};

const Panel = (data) => {
  return el(
    'main',
    { classList: ['content'] },
    el(
      'div',
      { classList: ['panel'] },
      el('h1', { classList: ['panel__heading'], text: `${data.location}` }),
      el(
        'div',
        { classList: ['panel__section'] },
        el('img', {
          classList: ['panel__icon', 'panel__icon--xl'],
          src: icon[data.icon],
        }),
        el('p', {
          classList: ['panel__text', 'font-weight--med'],
          text: `${data.conditions}`,
        })
      ),
      el(
        'div',
        { classList: ['panel__section'] },
        el(
          'div',
          { classList: ['panel__info'] },
          el('img', {
            classList: ['panel__icon', 'panel__icon--m'],
            src: thermometer,
          }),
          el(
            'h2',
            {
              classList: ['panel__subheading', 'panel__temperature'],
              text: `${data.temp}`,
            },
            el('span', {
              classList: ['panel__temperature--unit'],
              text: '°C',
            })
          )
        ),
        el(
          'p',
          {
            classList: ['panel__text', 'panel__temperature'],
            text: `Feels Like ${data.feelslike}`,
          },
          el('span', {
            classList: ['panel__temperature--unit'],
            text: '°C',
          })
        )
      ),
      el(
        'div',
        {
          classList: ['panel__section', 'panel__section--side', 'opacity-75'],
        },
        el(
          'div',
          { classList: ['panel__info'] },
          el('img', {
            classList: ['panel__icon', 'panel__icon--xs'],
            src: waterOutline,
          }),
          el('p', { classList: ['panel__text'], text: `${data.humidity}%` })
        ),
        el('div', { text: '|' }),
        el(
          'div',
          { classList: ['panel__info'] },
          el('img', {
            classList: ['panel__icon', 'panel__icon--xs'],
            src: windsock,
          }),
          el('p', { classList: ['panel__text'], text: `${data.windsped}` })
        )
      )
    )
  );
};

const NoDataPanel = () => {
  return el(
    'main',
    { classList: ['content'] },
    el(
      'div',
      { classList: ['panel'] },
      el('h1', {
        classList: ['panel__heading'],
        text: 'No weather data available',
      }),
      el('p', {
        classList: ['panel__text', 'opacity-75'],
        text: 'Start by searching a city name on the searchbox above!',
      })
    )
  );
};

export default Content;
