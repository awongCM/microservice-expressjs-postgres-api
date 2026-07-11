process.env.ACTIVE_ENV = "test";
process.env.JWT_SECRET = "test-secret-key";

const { connection } = require("../db/config");
const { registerAccount, getAccount } = require("../services/accountsService");
const {
  ValidationException,
  UnauthorizedAccessException,
} = require("../exceptions");

describe("accountsService validation", () => {
  beforeAll(async () => {
    await connection.sync({ force: true });
  });

  afterAll(async () => {
    await connection.close();
  });

  it("rejects invalid account type ids", async () => {
    await expect(registerAccount(1, "invalid", 0)).rejects.toBeInstanceOf(
      ValidationException
    );
  });

  it("rejects negative balances", async () => {
    await expect(registerAccount(1, 1, -10)).rejects.toBeInstanceOf(
      ValidationException
    );
  });

  it("rejects unauthorized account access", async () => {
    await expect(getAccount(1, 999)).rejects.toBeInstanceOf(
      UnauthorizedAccessException
    );
  });
});
