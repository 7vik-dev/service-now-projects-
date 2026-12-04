'use strict';
const { test } = require('node:test');
const { strictEqual } = require('node:assert');
const { chooseAssignmentGroup } = require('../src/routing.cjs');
const demo = { shortDescription: '[P4-AIM] Fictional incident' };
for (const [name, input, expected] of [
  ['network category', { category: 'network', subcategory: 'dns' }, 'network-l1'],
  ['hardware category', { category: 'hardware', subcategory: 'keyboard' }, 'endpoint-l1'],
  ['service override', { businessService: 'campus-portal', category: 'hardware' }, 'application-l1'],
  ['email subcategory', { category: 'inquiry', subcategory: 'email' }, 'network-l1'],
  ['fallback', { category: 'inquiry' }, 'service-desk-l1'],
  ['unmarked incident', { shortDescription: 'Other ticket' }, null],
  ['preserve existing group', { existingGroup: 'another-group' }, null]
]) test(name, () => strictEqual(chooseAssignmentGroup({ ...demo, ...input }), expected));
