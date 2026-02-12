import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';
 
test('should add correctly', () => {
    const operanA = 1;
    const operanB = 1;
 
// Action
    const actualValue = sum(operanA, operanB);
 
//     Assert
    const expectedValue = 2;
    assert.equal(actualValue, expectedValue);
});