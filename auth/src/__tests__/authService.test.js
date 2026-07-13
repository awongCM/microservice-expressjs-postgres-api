process.env.ACTIVE_ENV = "test";
process.env.JWT_SECRET = "test-secret-key";

const { connection } = require("../db/config");
const { registerUser, getTokenFromEmailAndPassword } = require("../services/authService");
const { CustomerAlreadyExistsException } = require("../exceptions");
const { ValidationException } = require("../exceptions");

describe("authService", () => {
  beforeAll(async () => {
    await connection.sync({ force: true });
  });

  afterAll(async () => {
    await connection.close();
  });

  it("registers and logs in a customer", async () => {
    await registerUser("Jane Doe", "jane@example.com", "secret123");

    const result = await getTokenFromEmailAndPassword(
      "jane@example.com",
      "secret123"
    );

    expect(result.token).toBeDefined();
    expect(result.customer.email).toBe("jane@example.com");
  });

  it("rejects duplicate registrations", async () => {
    await expect(
      registerUser("Jane Doe", "duplicate@example.com", "secret123")
    ).resolves.toBeUndefined();

    await expect(
      registerUser("Other User", "duplicate@example.com", "secret123")
    ).rejects.toBeInstanceOf(CustomerAlreadyExistsException);
  });

  it("rejects invalid registration input", async () => {
    await expect(registerUser("", "bad-email", "short")).rejects.toBeInstanceOf(
      ValidationException
    );
  });
});
