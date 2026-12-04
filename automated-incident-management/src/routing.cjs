'use strict';

// Portable representation of the ServiceNow before-insert routing decision.
function chooseAssignmentGroup({ shortDescription = '', existingGroup = '',
  businessService = '', category = '', subcategory = '' } = {}) {
  if (!shortDescription.startsWith('[P4-AIM]') || existingGroup) return null;
  if (businessService === 'campus-portal') return 'application-l1';
  if (category === 'network' || (category === 'inquiry' && subcategory === 'email'))
    return 'network-l1';
  if (category === 'hardware') return 'endpoint-l1';
  if (category === 'software' || category === 'database') return 'application-l1';
  return 'service-desk-l1';
}
module.exports = { chooseAssignmentGroup };
