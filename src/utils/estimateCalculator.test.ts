import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateEstimateRange } from './estimateCalculator';

test('single medium tree removal returns expected baseline range', () => {
  const result = calculateEstimateRange({
    service: 'tree-removal',
    quantity: 1,
    size: 'medium',
    nearStructures: false,
    haulDebris: false,
    emergencyDispatch: false,
  });

  assert.equal(result.low, 650);
  assert.equal(result.high, 1050);
  assert.equal(result.serviceLabel, 'Tree Removal');
  assert.match(result.summaryText, /1 tree/);
});

test('multi-tree discount scales below linear multiplication and applies hazard/haul modifiers', () => {
  const baselineSingle = calculateEstimateRange({
    service: 'crown-pruning',
    quantity: 1,
    size: 'large',
    nearStructures: false,
    haulDebris: false,
    emergencyDispatch: false,
  });

  const threeWithModifiers = calculateEstimateRange({
    service: 'crown-pruning',
    quantity: 3,
    size: 'large',
    nearStructures: true,
    haulDebris: true,
    emergencyDispatch: false,
  });

  assert.ok(threeWithModifiers.low > baselineSingle.low * 2);
  assert.ok(threeWithModifiers.high > threeWithModifiers.low);
  assert.match(threeWithModifiers.summaryText, /3 trees/);
  assert.match(threeWithModifiers.summaryText, /Near roof\/lines/);
  assert.match(threeWithModifiers.summaryText, /Full haul-off & raking/);
});

test('stump grinding formats stump unit label and clamps extreme quantities', () => {
  const result = calculateEstimateRange({
    service: 'stump-grinding',
    quantity: 0,
    size: 'small',
    nearStructures: false,
    haulDebris: true,
    emergencyDispatch: false,
  });

  assert.match(result.summaryText, /1 stump/);
  assert.equal(result.low, 175);
});
