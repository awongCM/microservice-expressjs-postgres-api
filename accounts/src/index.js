const app = require("./server");
const { connection } = require("./db/config");
const { seedAccountTypes } = require("./services");
const { startService } = require("./utils/startup");

const port = 3003;

startService({
  connection,
  syncFn: async () => {
    await connection.sync();
    await seedAccountTypes();
  },
  app,
  port,
  label: "Accounts service",
}).catch((error) => {
  console.error("Failed to start accounts service:", error);
  process.exit(1);
});
