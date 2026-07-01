// TODO: Implement tenant management with RLS

/**
 * Create a new tenant (organisation).
 * @param {string} name - Tenant name
 * @param {string} ownerId - UUID of the user creating the tenant
 * @returns {Promise<Object>} The created tenant with id, name, owner_id
 */
async function createTenant(name, ownerId) {
  // TODO: implement — insert into 'tenants' table, return created row
  throw new Error('TODO: implement');
}

/**
 * Get a tenant by ID.
 * @param {string} tenantId - Tenant UUID
 * @returns {Promise<Object>} Tenant object
 */
async function getTenant(tenantId) {
  // TODO: implement — query 'tenants' table by id (RLS enforced)
  throw new Error('TODO: implement');
}

/**
 * Switch the active tenant context for the current user.
 * @param {string} userId - User UUID
 * @param {string} tenantId - Tenant UUID to switch to
 * @returns {Promise<Object>} Updated user-tenant association
 */
async function switchTenant(userId, tenantId) {
  // TODO: implement — update user's active_tenant_id
  throw new Error('TODO: implement');
}

module.exports = { createTenant, getTenant, switchTenant };
