const app = require("./server");
const { connection } = require("./db/config");
const { seedAccountTypes } = require("./services");

const port = 3003;

async function start() {
  await connection.authenticate();
  await connection.sync();
  await seedAccountTypes();
  app.listen(port, () => {
    console.log(`Accounts service listening on port: ${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start accounts service:", error);
  process.exit(1);
});
