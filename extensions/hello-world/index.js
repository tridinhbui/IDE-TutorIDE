// Hello World Extension — demonstrates commands and notifications
IDE.registerExtension('hello-world', (api) => {
  api.commands.register('Hello World: Greet', () => {
    api.notifications.show('Hello from the Hello World extension!', 'info');
  });

  api.commands.register('Hello World: Insert Snippet', () => {
    const lang = api.editor.getLanguage();
    let snippet;
    if (lang === 'python') {
      snippet = 'def hello():\n    print("Hello from extension!")\n';
    } else {
      snippet = 'function hello() {\n  console.log("Hello from extension!");\n}\n';
    }
    api.editor.insertText(snippet);
    api.notifications.show('Snippet inserted!');
  });
});
