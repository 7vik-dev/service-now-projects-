'use strict';

// Portable representation of the HealthCore rules for fictional demo records.
// Local ServiceNow record IDs and native approval wiring are intentionally absent.
const groups = Object.freeze({
  ehr: 'EHR Support',
  'patient-portal': 'Clinical Applications',
  pharmacy: 'Clinical Applications',
  pacs: 'Clinical Applications',
  'clinical-apps': 'Clinical Applications',
  network: 'Healthcare Infrastructure'
});
function route({ marked, service, security = false, existingGroup = null,
  clinicalImpact = 'none' }) {
  if (!marked || !Object.hasOwn(groups, service)) return null;
  return {
    assignmentGroup: existingGroup || (security ? 'Security Operations' : groups[service]),
    priorityInputs: clinicalImpact === 'critical' ? { impact: 1, urgency: 1 } : null
  };
}
function nextApprovalStep(manager, security, fulfillmentExists = false) {
  if (manager === 'rejected') return 'cancel';
  if (manager !== 'approved') return 'wait-manager';
  if (security === 'rejected') return 'cancel';
  if (security !== 'approved') return 'wait-security';
  return fulfillmentExists ? 'keep-existing-task' : 'create-one-task';
}
module.exports = { route, nextApprovalStep };
