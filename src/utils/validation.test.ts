import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEstimateTicketText,
  buildSmsHref,
  formatHashForRoute,
  formatUsPhone,
  isValidUsPhone,
  parseRouteFromHash,
  validateEstimateForm,
} from './validation';

test('hash route parser handles all 4 routes and defaults cleanly to home', () => {
  assert.equal(parseRouteFromHash(''), 'home');
  assert.equal(parseRouteFromHash('#/'), 'home');
  assert.equal(parseRouteFromHash('#/services'), 'services');
  assert.equal(parseRouteFromHash('#/work'), 'work');
  assert.equal(parseRouteFromHash('#/contact'), 'contact');
  assert.equal(parseRouteFromHash('#/unknown'), 'home');
  assert.equal(formatHashForRoute('services'), '#/services');
  assert.equal(formatHashForRoute('home'), '#/');
});

test('phone validation and formatting handles 10-digit and 1+10-digit numbers', () => {
  assert.equal(isValidUsPhone('940-730-3338'), true);
  assert.equal(isValidUsPhone('19407303338'), true);
  assert.equal(isValidUsPhone('940-73'), false);
  assert.equal(formatUsPhone('9407303338'), '(940) 730-3338');
});

test('form validator catches missing required fields and passes valid submission', () => {
  const emptyErrors = validateEstimateForm({
    fullName: '',
    phone: '123',
    email: 'not-an-email',
    address: '',
    service: '',
    details: '',
  });

  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.address);
  assert.ok(emptyErrors.service);

  const validErrors = validateEstimateForm({
    fullName: 'Taylor Brooks',
    phone: '940-555-0148',
    email: '',
    address: '2104 Faith Ave, Wichita Falls',
    service: 'Tree Removal',
    details: 'Large oak leaning near garage.',
  });

  assert.deepEqual(validErrors, {});
});

test('ticket formatter and SMS href encode estimate summary properly', () => {
  const ticket = buildEstimateTicketText({
    fullName: 'Taylor Brooks',
    phone: '9405550148',
    email: '',
    address: 'Country Club, Wichita Falls',
    service: 'Stump Grinding',
    details: '2 oak stumps',
  });

  assert.match(ticket, /\(940\) 555-0148/);
  assert.match(ticket, /Stump Grinding/);
  const href = buildSmsHref('9407303338', {
    fullName: 'Taylor Brooks',
    phone: '9405550148',
    email: '',
    address: 'Country Club, Wichita Falls',
    service: 'Stump Grinding',
    details: '2 oak stumps',
  });
  assert.ok(href.startsWith('sms:9407303338?&body='));
});
