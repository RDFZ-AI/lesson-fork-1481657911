import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

export function mount(page) {
  try {
    localStorage.removeItem('gewu-ai');
  } catch {
    // Storage may be disabled in private browsing.
  }
  const root = createRoot(document.getElementById('root'));
  // Canvas controllers need their elements as soon as this returns.
  flushSync(() => root.render(page));
}
