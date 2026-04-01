import * as monaco from 'monaco-editor';

export function createEditor(container: HTMLElement) {
  return monaco.editor.create(container, {
    value: `console.log("JoliCode ready 🚀");`,
    language: 'javascript',
    theme: 'vs-light'
  })
}