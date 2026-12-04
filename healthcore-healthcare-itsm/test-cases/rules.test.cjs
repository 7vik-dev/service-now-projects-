'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { route, nextApprovalStep } = require('../scripts/reference-rules.cjs');

test('critical EHR outage goes to EHR Support with high impact and urgency', () => {
  assert.deepEqual(route({ marked: true, service: 'ehr', clinicalImpact: 'critical' }),
    { assignmentGroup: 'EHR Support', priorityInputs: { impact: 1, urgency: 1 } });
});
test('routes network and security incidents separately', () => {
  assert.equal(route({ marked: true, service: 'network' }).assignmentGroup, 'Healthcare Infrastructure');
  assert.equal(route({ marked: true, service: 'pacs', security: true }).assignmentGroup, 'Security Operations');
});
test('ignores unmarked and unknown services and preserves assignment', () => {
  assert.equal(route({ marked: false, service: 'ehr' }), null);
  assert.equal(route({ marked: true, service: 'constructor' }), null);
  assert.equal(route({ marked: true, service: 'ehr', existingGroup: 'Manual' }).assignmentGroup, 'Manual');
});
test('rejecting either approval cancels the request', () => {
  assert.equal(nextApprovalStep('rejected', undefined), 'cancel');
  assert.equal(nextApprovalStep('approved', 'rejected'), 'cancel');
});
test('Security cannot release fulfillment before manager approval', () => {
  assert.equal(nextApprovalStep('requested', 'approved'), 'wait-manager');
  assert.equal(nextApprovalStep('approved', 'requested'), 'wait-security');
});
test('dual approval creates exactly one fulfillment task', () => {
  assert.equal(nextApprovalStep('approved', 'approved'), 'create-one-task');
  assert.equal(nextApprovalStep('approved', 'approved', true), 'keep-existing-task');
});
