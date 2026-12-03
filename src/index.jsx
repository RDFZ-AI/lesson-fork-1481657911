import './index.css';
import html from './index.html?raw';
import script from './index.js?raw';
import { mount } from './mount.jsx';
mount(html, script);
