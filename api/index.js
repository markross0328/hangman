import express from 'express';
import cors from 'cors';
import { docClient, initDb } from './db.js';
import { GetCommand, PutCommand } from '@aws-sdk/lib-dynamodb';

const app = express();
const PORT = process.env.PORT || 3001;
const TABLE_NAME = "Players";

app.use(cors());
app.use(express.json());

// GET player stats
app.get('/player/:name', async (req, res) => {
  const { name } = req.params;
  
  if (!name) return res.status(400).json({ error: "Missing player name" });

  try {
    const getParams = {
      TableName: TABLE_NAME,
      Key: { playerName: name }
    };
    
    const { Item } = await docClient.send(new GetCommand(getParams));

    if (Item) {
      // Player found, return existing stats
      return res.status(200).json(Item);
    } else {
      // Player new, create with 0 wins/losses and return
      const newPlayer = {
        playerName: name,
        wins: 0,
        losses: 0
      };
      
      const putParams = {
        TableName: TABLE_NAME,
        Item: newPlayer
      };

      await docClient.send(new PutCommand(putParams));
      return res.status(201).json(newPlayer);
    }
  } catch (err) {
    console.error("Error fetching/creating player:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// PUT update player stats
app.put('/player/:name', async (req, res) => {
  const { name } = req.params;
  const { wins, losses } = req.body;

  if (typeof wins !== 'number' || typeof losses !== 'number') {
    return res.status(400).json({ error: "Wins and losses must be numbers" });
  }

  try {
    const putParams = {
      TableName: TABLE_NAME,
      Item: {
        playerName: name,
        wins,
        losses
      }
    };

    await docClient.send(new PutCommand(putParams));
    res.status(200).json({ message: "Player stats updated successfully" });
  } catch (err) {
    console.error("Error updating player stats:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Start the server and initialize the DB
app.listen(PORT, async () => {
  console.log(`API running on http://localhost:${PORT}`);
  await initDb();
});

export default app; // For testing purposes
