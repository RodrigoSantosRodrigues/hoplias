import { createRoot } from 'react-dom/client';

const roots = new WeakMap();

export default function renderEditorNode(element, container) {
  let root = roots.get(container);
  if (!root) {
    root = createRoot(container);
    roots.set(container, root);
  }
  root.render(element);
}
