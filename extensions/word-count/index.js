// Word Count Extension — demonstrates commands + reading editor content
IDE.registerExtension('word-count', (api) => {
  api.commands.register('Word Count: Full File', () => {
    const text = api.editor.getValue();
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const lines = text.split('\n').length;
    const chars = text.length;
    api.notifications.show(
      `${words} words, ${lines} lines, ${chars} chars`,
      'info',
    );
  });

  api.commands.register('Word Count: Selection', () => {
    const text = api.editor.getSelectedText();
    if (!text) {
      api.notifications.show('No text selected', 'warning');
      return;
    }
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    api.notifications.show(`Selection: ${words} words, ${text.length} chars`);
  });
});
