import './style.css';
import Header from './components/Header/Header.js';
import Footer from './components/Footer/Footer.js';
import el from './utils/createElement.js';

document.documentElement.setAttribute('data-theme', 'dark');
document.body.replaceChildren(Header(), el('div'), Footer());
