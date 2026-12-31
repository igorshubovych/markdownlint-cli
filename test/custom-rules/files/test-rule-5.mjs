const rule = {
  names: ['test-rule-5'],
  description: 'Test rule 5 broken',
  tags: ['test'],
  function: (parameters, onError) => {
    onError({
      lineNumber: 1,
    });
  },
};

export default rule;
