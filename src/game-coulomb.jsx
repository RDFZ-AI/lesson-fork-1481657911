import './game-coulomb.css';
import html from './game-coulomb.html?raw';
import script from './game-coulomb.js?raw';
import { mount } from './mount.jsx';

// 原页面脚本插入的四类时代页面必须与 pgTor 位于同一父节点。
// React 挂载后 pgTor 不再是 body 的直接子节点；仅调整插入目标，保留原脚本执行顺序。
const mountedScript = script.replaceAll(
  'document.body.insertBefore(',
  "document.getElementById('pgTor').parentNode.insertBefore("
);
mount('<div class="inner"><a href="index.html">← 返回发现之路</a></div>' + html, mountedScript);
