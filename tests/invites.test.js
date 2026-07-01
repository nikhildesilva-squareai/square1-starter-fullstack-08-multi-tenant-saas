const { createInvite } = require('../src/lib/invites');

describe('createInvite', () => {
  it('should return an invite object with a token', async () => {
    const invite = await createInvite('tenant-123', 'user@example.com', 'member');
    expect(invite).toHaveProperty('token');
    expect(typeof invite.token).toBe('string');
  });
});
