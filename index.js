import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());


const TOKEN = "EAAMvSuZB5CwEBR1iXgMEXhk9eNOWIXBFI9MfMcV8H47RfMqDb3YVarqvZAWI115PZCsQh1LDIuKOLTFKA5tyV0bRIbdyZAtW0fakdgIBhG5NuY41y5ZA9irxv8RSOzG0yxSysdOZCdsALGhfOW7DoccLnwqIm3Fmd2cwy1N304gEWznZAN8etZCJDmpReMVZCKMFUAPOmXyLfNp2uX1UANDZAzY3I37GqcTePiY3Kj";

const PHONE_ID = 1081284625077143;
// Webhook verify
app.get("/webhook", (req, res) => {
  const verify_token = "mytoken";
  if (req.query["hub.verify_token"] === verify_token) {
    res.send(req.query["hub.challenge"]);
  } else {
    res.send("Invalid");
  }
});

// Message receive
app.post("/webhook", async (req, res) => {
  const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

  if (message) {
    const from = message.from;
    const text = message.text?.body;

    let reply = "Hello 👋";

    if (text?.toLowerCase().includes("hi")) {
      reply = "Hello! How can I help you?";
    }

    await axios.post(
      `https://graph.facebook.com/v20.0/${PHONE_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: from,
        text: { body: reply }
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );
  }

  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log("Bot running");
});
