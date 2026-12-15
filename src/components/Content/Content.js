import './Content.css';
import el from '../../utils/createElement.js';
import { ICONS as icon } from '../../utils/weatherIcons.js';
import thermometer from '../../assets/icons/thermometer.svg';
import waterOutline from '../../assets/icons/water-outline.svg';
import windsock from '../../assets/icons/windsock.svg';

const Content = () => {
  return el(
    'main',
    { classList: ['content'] },
    el(
      'div',
      { classList: ['panel'] },
      el('h1', { classList: ['panel__heading'], text: 'Jakarta' }),
      el(
        'div',
        { classList: ['panel__section'] },
        el('img', {
          classList: ['panel__icon', 'panel__icon--xl'],
          src: icon['clear-night'],
        }),
        el('p', {
          classList: ['panel__text', 'font-weight--med'],
          text: 'Clear',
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
              text: '32',
            },
            el('span', { classList: ['panel__temperature--unit'], text: '°C' })
          )
        ),
        el(
          'p',
          {
            classList: ['panel__text', 'panel__temperature'],
            text: 'Feels Like 32',
          },
          el('span', {
            classList: ['panel__temperature--unit'],
            text: '°C',
          })
        )
      ),
      el(
        'div',
        { classList: ['panel__section', 'panel__section--side', 'opacity-75'] },
        el(
          'div',
          { classList: ['panel__info'] },
          el('img', {
            classList: ['panel__icon', 'panel__icon--xs'],
            src: waterOutline,
          }),
          el('p', { classList: ['panel__text'], text: '67%' })
        ),
        el('div', { text: '|' }),
        el(
          'div',
          { classList: ['panel__info'] },
          el('img', {
            classList: ['panel__icon', 'panel__icon--xs'],
            src: windsock,
          }),
          el('p', { classList: ['panel__text'], text: '10km/h' })
        )
      )
    )
  );
};

export default Content;
