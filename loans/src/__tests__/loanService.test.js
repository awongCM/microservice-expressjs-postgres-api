process.env.ACTIVE_ENV = "test";
process.env.JWT_SECRET = "test-secret-key";

const { registerLoan } = require("../services/loanService");
const { ValidationException } = require("../exceptions");

describe("loanService validation", () => {
  it("rejects invalid loan type ids", async () => {
    await expect(registerLoan(1, "invalid", 1000)).rejects.toBeInstanceOf(
      ValidationException
    );
  });

  it("rejects non-positive loan amounts", async () => {
    await expect(registerLoan(1, 1, 0)).rejects.toBeInstanceOf(
      ValidationException
    );
  });
});
