const app = require("./server");
const { connection } = require("./db/config");
const { seedLoanTypes } = require("./services");

const port = 3002;

async function start() {
  await connection.authenticate();
  await connection.sync();
  await seedLoanTypes();
  app.listen(port, () => {
    console.log(`Loans service listening on port: ${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start loans service:", error);
  process.exit(1);
});
