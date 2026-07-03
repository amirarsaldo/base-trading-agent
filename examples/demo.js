const Trader = require('../agent/trader');
const config = require('../config/config');

async function main() {
  const trader = new Trader(config);
  const result = await trader.run({ example: true });
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
