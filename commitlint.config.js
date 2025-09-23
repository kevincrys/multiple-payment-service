module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'docs',
        'style',
        'refactor',
        'test',
        'chore'
      ]
    ],
    'scope-enum': [
      2,
      'always',
      [
        'api',
        'payment',
        'webhook',
        'refund',
        'reconciliation',
        'domain',
        'infrastructure',
        'gateway',
        'security',
        'ci',
        'deps'
      ]
    ],
    'subject-case': [2, 'never', ['sentence-case', 'start-case', 'pascal-case', 'upper-case']],
    'subject-max-length': [2, 'always', 50],
    'subject-min-length': [2, 'always', 10],
    'body-max-line-length': [2, 'always', 100]
  }
};
