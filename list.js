const client = require("./client");


async function init() {
await client.lpush("product",1)
await client.lpush("product",2)
await client.lpush("product",3)
await client.lpush("product",4)
await client.lpush("product",5)
await client.lpush("product",6)
}
init();