import './style.css';
import Header from './components/Header/Header.js';
import Footer from './components/Footer/Footer.js';
import Content from './components/Content/Content.js';
import { getSettings } from './utils/view.js';

document.documentElement.setAttribute('data-theme', getSettings()['theme']);
document.body.replaceChildren(Header(), Content(), Footer());
