const client = require("./client");

async function init() {
    await client.set("user:2","Rahim ismal")
    // apply TTL
    // await client.expire("user:2", 10)
    const result = await client.get("user:2");
    console.log(result);
}
init()