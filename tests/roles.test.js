const { checkPermission } = require('../src/lib/roles');

describe('checkPermission', () => {
  it('should return a boolean', async () => {
    const result = await checkPermission('tenant-123', 'user-456', 'manage_members');
    expect(typeof result).toBe('boolean');
  });
});
