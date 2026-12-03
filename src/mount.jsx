import React, { useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import anime from 'animejs';

window.anime = anime;
window.GEWU_BASE = import.meta.env.BASE_URL;
try { localStorage.removeItem('gewu-ai'); } catch (_) { /* Storage may be unavailable. */ }

function Lesson({ html, script }) {
  useLayoutEffect(() => {
    const element = document.createElement('script');
    element.textContent = script;
    document.body.appendChild(element);
    return () => element.remove();
  }, [script]);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export function mount(html, script) {
  createRoot(document.getElementById('root')).render(<Lesson html={html} script={script} />);
}
