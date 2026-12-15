import './style.css';
import Header from './components/Header/Header.js';
import Footer from './components/Footer/Footer.js';
import Content from './components/Content/Content.js';

document.documentElement.setAttribute('data-theme', 'dark');
document.body.replaceChildren(Header(), Content(), Footer());
