process.env.ACTIVE_ENV = "test";
process.env.JWT_SECRET = "test-secret-key";

const { hashPassword, verifyPassword, getJWTToken } = require("../utils/crypto");
const jwt = require("jsonwebtoken");

describe("crypto", () => {
  it("hashes and verifies passwords with bcrypt", async () => {
    const hash = await hashPassword("secret123");
    expect(hash).not.toBe("secret123");
    await expect(verifyPassword("secret123", hash)).resolves.toBe(true);
    await expect(verifyPassword("wrong-password", hash)).resolves.toBe(false);
  });

  it("issues verifiable JWT tokens", () => {
    const token = getJWTToken({ id: 1, email: "user@example.com" });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    expect(payload.id).toBe(1);
    expect(payload.email).toBe("user@example.com");
  });
});
