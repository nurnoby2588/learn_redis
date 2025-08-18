const client = require("./client");


async function init() {
// await client.lpush("product",1)
// await client.lpush("product",2)
// await client.lpush("product",3)
// await client.lpush("product",4)
// await client.lpush("product",5)
// await client.lpush("product",6)
// const res1 = await client.lrange("product", 0,3);
const res1 = await client.blpop("product", 80)
console.log(res1);
}
init();