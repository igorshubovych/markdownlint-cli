const rule = {
  names: ['markdownlint-cli-local-test-rule-esm'],
  description: 'Test rule package esm broken',
  tags: ['test'],
  function: (parameters, onError) => {
    onError({
      lineNumber: 1,
    });
  },
};

export default rule;
