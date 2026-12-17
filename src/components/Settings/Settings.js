import './Settings.css';
import el from '../../utils/createElement.js';
import { getSettings, setSettings } from '../../utils/view.js';
import { capitalize } from '../../utils/formatString.js';

const Settings = () => {
  return el(
    'div',
    {
      id: 'settings',
      classList: ['settings'],
      attr: { popover: '' },
    },
    el(
      'div',
      {},
      RadioBtnGroup('theme', 'Theme', ['light', 'dark']),
      RadioBtnGroup('unit', 'Displayed Unit', ['metric', 'imperial'])
    )
  );
};

const RadioBtnGroup = (name, title, values) => {
  return el(
    'fieldset',
    { classList: ['radio-btn-group'] },
    el('legend', { text: title }),
    ...values.map((value) => {
      const input = el('input', {
        classList: ['radio-btn__body'],
        attr: { type: 'radio', name, value },
      });
      input.checked = getSettings()[name] === value;
      input.addEventListener('change', () => setSettings(name, value));
      return el(
        'label',
        { classList: ['radio-btn'] },
        input,
        el('div', { classList: ['radio-btn__text'], text: capitalize(value) })
      );
    })
  );
};

export default Settings;
