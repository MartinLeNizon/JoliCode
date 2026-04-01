import * as monaco from 'monaco-editor';

(self as any).MonacoEnvironment = {
  getWorkerUrl: function (moduleId: string, label: string) {
    if (label === 'json') return '/node_modules/monaco-editor/esm/vs/language/json/json.worker.js';
    if (label === 'css' || label === 'scss' || label === 'less') return '/node_modules/monaco-editor/esm/vs/language/css/css.worker.js';
    if (label === 'html' || label === 'handlebars' || label === 'razor') return '/node_modules/monaco-editor/esm/vs/language/html/html.worker.js';
    if (label === 'typescript' || label === 'javascript') return '/node_modules/monaco-editor/esm/vs/language/typescript/ts.worker.js';
    return '/node_modules/monaco-editor/esm/vs/editor/editor.worker.js';
  }
};

export function createEditor(container: HTMLElement) {
  return monaco.editor.create(container, {
    value: `\nconsole.log("JoliCode ready 🚀");`,
    language: 'javascript',
    theme: 'vs-light'
  })
}