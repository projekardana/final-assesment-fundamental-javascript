import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test("should return 0 if string passed on numA parameter", () => {
    // Arrange
    const numA = "5";
    const numB = 4;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if string passed on numB parameter", () => {
    // Arrange
    const numA = "10";
    const numB = 8;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if numA is negative", () => {
    // Arrange
    const numA = -5;
    const numB = 4;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if numB is negative", () => {
    // Arrange
    const numA = 5;
    const numB = -4;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if both numA and numB are negative", () => {
    // Arrange
    const numA = -5;
    const numB = -4;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return correct sum if both are positive numbers", () => {
    // Arrange
    const numA = 5;
    const numB = 4;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 9);
});

test("should return 0 if numA is zero and numB is negative", () => {
    // Arrange
    const numA = 0;
    const numB = -4;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if numA is zero and numB is positive", () => {
    // Arrange
    const numA = 0;
    const numB = 4;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 4);
});

test("should return 0 if numA is positive and numB is zero", () => {
    // Arrange
    const numA = 5;
    const numB = 0;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 5);
});

test("should return 0 if both are zero", () => {
    // Arrange
    const numA = 0;
    const numB = 0;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if numA is boolean", () => {
    // Arrange
    const numA = true;
    const numB = 4;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if numB is boolean", () => {
    // Arrange
    const numA = 5;
    const numB = true;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if numA is null", () => {
    // Arrange
    const numA = null;
    const numB = 4;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if numB is null", () => {
    // Arrange
    const numA = 5;
    const numB = null;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if numA is undefined", () => {
    // Arrange
    const numA = undefined;
    const numB = 4;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});

test("should return 0 if numB is undefined", () => {
    // Arrange
    const numA = 5;
    const numB = undefined;

    // Act
    const result = sum(numA, numB);

    // Assert
    assert.strictEqual(result, 0);
});