import './style.css';
import Header from './components/Header/Header.js';

document.documentElement.setAttribute('data-theme', 'dark');
document.body.replaceChildren(Header());
