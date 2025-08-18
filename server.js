const { default: axios } = require("axios");
const express = require("express");
const client = require("./client");
const app = express();

app.use(express.json());
app.get("/", async (req, res) => {
  const cashValue = await client.get("todos");
  if (cashValue) return res.json(JSON.parse(cashValue));
  console.log(cashValue);
  const  todos  = await axios.get(
    "https://jsonplaceholder.typicode.com/todos"
  );
  
  await client.set("todos", JSON.stringify(todos.data));
  await client.expire("todos", 30);
  res.send(todos.data);
});
app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
