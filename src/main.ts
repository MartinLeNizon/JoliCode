import { createEditor } from './editor/createEditor';

const container = document.getElementById('editor');
const toggleBtn = document.getElementById('toggleLock');
const openBtn = document.getElementById('openFile');

if (!container) throw new Error('Editor container not found');
if (!toggleBtn) throw new Error('Toggle button not found');
if (!openBtn) throw new Error('Open button not found');

const editor = createEditor(container);
let isLocked = false;

toggleBtn.addEventListener('click', () => {
  isLocked = !isLocked;
  editor.updateOptions({ readOnly: isLocked });
  toggleBtn.textContent = isLocked ? 'Unlock' : 'Lock';
});

// ---------------- File Open Logic ----------------

openBtn.addEventListener('click', async () => {
  const isElectron = !!(window as any).require;

  if (isElectron) {
    // implement
  } else { // web version
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.js';
    input.onchange = () => {
      if (!input.files?.length) return;
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const text = reader.result as string;
        editor.setValue(text);
      };
      reader.readAsText(file);
    };
    input.click();
  }
});