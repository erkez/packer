'use strict';

const style = require('./prettier-config');

const prettierRule = ['error', { ...style }];
const prettierTypescriptRule = ['error', { ...style, parser: 'typescript' }];

module.exports = {
    prettierRule,
    prettierTypescriptRule
};
