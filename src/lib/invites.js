// TODO: Implement tenant invitation system

/**
 * Create an invitation to join a tenant.
 * @param {string} tenantId - Tenant UUID
 * @param {string} email - Invitee email
 * @param {string} role - Role to assign (e.g. 'member', 'admin')
 * @returns {Promise<Object>} Invite object with id, token, email, role
 */
async function createInvite(tenantId, email, role = 'member') {
  // TODO: implement — insert into 'invites' table with a unique token
  throw new Error('TODO: implement');
}

/**
 * Accept an invitation using its token.
 * @param {string} token - Invite token
 * @param {string} userId - UUID of the user accepting
 * @returns {Promise<Object>} The tenant membership record
 */
async function acceptInvite(token, userId) {
  // TODO: implement — validate token, create membership, mark invite used
  throw new Error('TODO: implement');
}

/**
 * List all pending invites for a tenant.
 * @param {string} tenantId - Tenant UUID
 * @returns {Promise<Array>} Array of invite objects
 */
async function listInvites(tenantId) {
  // TODO: implement — query 'invites' where tenant_id matches and status = 'pending'
  throw new Error('TODO: implement');
}

module.exports = { createInvite, acceptInvite, listInvites };
