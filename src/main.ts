import { createEditor } from './editor/createEditor';

const container = document.getElementById('editor');

if (!container) {
  throw new Error('Editor container not found');
}

createEditor(container);