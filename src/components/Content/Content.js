import './Content.css';
import el from '../../utils/createElement.js';
import thermometer from '../../assets/icons/thermometer.svg';
import waterOutline from '../../assets/icons/water-outline.svg';
import windsock from '../../assets/icons/windsock.svg';
import { getSettings, getState, subscribe } from '../../utils/view.js';
import { capitalize } from '../../utils/formatString.js';
import { celciusToFahrenheit, kmphToMph } from '../../utils/convert.js';

const Content = () => {
  const root = el('main', { classList: ['content'] });
  const render = () => {
    const state = getState();
    if (state.errorMsg) {
      root.replaceChildren(Error(state.errorMsg));
      return;
    }
    if (state.isLoading) {
      root.replaceChildren(Loading());
      return;
    }
    if (!state.data) {
      root.replaceChildren(NoDataPanel());
      return;
    }
    root.replaceChildren(Panel(state.data));
    root.style.backgroundImage = `url(${state.data.bg[getSettings().theme]})`;
  };

  render();
  subscribe(render);
  return root;
};

const Panel = (data) => {
  const imperial = getSettings().unit === 'imperial';
  const temp = imperial ? celciusToFahrenheit(data.temp) : data.temp;
  const feelsLike = imperial
    ? celciusToFahrenheit(data.feelslike)
    : data.feelslike;
  const tempUnit = imperial ? '°F' : '°C';
  const wind = imperial
    ? `${kmphToMph(data.windspeed)} mph`
    : `${data.windspeed} km/h`;

  return el(
    'div',
    { classList: ['panel'] },
    el('h1', {
      classList: ['panel__heading'],
      text: capitalize(data.location),
    }),
    el(
      'div',
      { classList: ['panel__section'] },
      el('img', {
        classList: ['panel__icon', 'panel__icon--xl'],
        src: data.weatherIcon,
      }),
      el('p', {
        classList: ['panel__text', 'font-weight--med'],
        text: data.conditions,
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
            text: `${temp}`,
          },
          el('span', {
            classList: ['panel__temperature--unit'],
            text: tempUnit,
          })
        )
      ),
      el(
        'p',
        {
          classList: ['panel__text', 'panel__temperature'],
          text: `Feels Like ${feelsLike}`,
        },
        el('span', {
          classList: ['panel__temperature--unit'],
          text: tempUnit,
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
        el('p', { classList: ['panel__text'], text: wind })
      )
    )
  );
};

const NoDataPanel = () => {
  return el(
    'div',
    { classList: ['panel'] },
    el(
      'div',
      { classList: ['panel__section'] },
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

const Loading = () => {
  return el(
    'div',
    { classList: ['panel'] },
    el(
      'div',
      { classList: ['panel__section'] },
      el('h1', {
        classList: ['panel__heading'],
        text: 'Loading data...',
      }),
      el('p', {
        classList: ['panel__text', 'opacity-75'],
        text: 'Please wait a moment',
      })
    )
  );
};

const Error = (errorMsg) => {
  return el(
    'div',
    { classList: ['panel', 'panel--danger'] },
    el(
      'div',
      { classList: ['panel__section'] },
      el('h1', {
        classList: ['panel__heading'],
        text: 'Error!',
      }),
      el('p', {
        classList: ['panel__text', 'opacity-75'],
        text: errorMsg,
      })
    )
  );
};

export default Content;
