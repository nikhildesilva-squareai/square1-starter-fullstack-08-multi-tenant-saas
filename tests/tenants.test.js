const { createTenant } = require('../src/lib/tenants');

describe('createTenant', () => {
  it('should return a tenant object with an id', async () => {
    const tenant = await createTenant('Acme Corp', 'owner-123');
    expect(tenant).toHaveProperty('id');
    expect(typeof tenant.id).toBe('string');
  });
});
