const { setReady } = require("./health");

async function connectWithRetry(connection, syncFn, maxAttempts = 10) {
  let lastError;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await connection.authenticate();
      if (syncFn) {
        await syncFn();
      }
      return;
    } catch (error) {
      lastError = error;
      const delayMs = Math.min(1000 * attempt, 5000);
      console.warn(
        `Database connection attempt ${attempt}/${maxAttempts} failed. Retrying in ${delayMs}ms...`
      );
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw lastError;
}

async function startService({ connection, syncFn, app, port, label }) {
  await connectWithRetry(connection, syncFn);
  setReady();
  app.listen(port, () => {
    console.log(`${label} listening on port: ${port}`);
  });
}

module.exports = { connectWithRetry, startService };
