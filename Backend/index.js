import express from "express";
import AWS from "aws-sdk";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Configure DynamoDB
AWS.config.update({ region: "us-east-1" }); // change region if needed
const dynamo = new AWS.DynamoDB.DocumentClient();
const TABLE_NAME = "Users";

// API route
app.post("/api/save", async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and Email required" });
  }

  const params = {
    TableName: TABLE_NAME,
    Item: { email, name },
  };

  try {
    await dynamo.put(params).promise();
    res.json({ message: "User saved successfully!" });
  } catch (err) {
    console.error("DynamoDB Error:", err);
    res.status(500).json({ error: "Error saving user" });
  }
});

app.listen(3000, () => console.log("✅ Backend running on port 3000"));
