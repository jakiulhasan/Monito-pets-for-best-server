const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();
const port = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.8gmleuq.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

app.get("/", (req, res) => {
  res.send("Monito Pets For Best server is running");
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();
    const db = client.db("MonitoPetsShop");
    const petCollection = db.collection("our_pets");
    const petKnowledgeCollection = db.collection("pet_knowledge");

    // Users Apis
    app.get("/pets", async (req, res) => {
      try {
        const cursor = petCollection.find();
        const result = await cursor.toArray();
        console.log(result.length);
        res.send(result);
      } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });
    app.get("/pets-knowledge", async (req, res) => {
      try {
        const cursor = petKnowledgeCollection.find();
        const result = await cursor.toArray();
        console.log(result.length);
        res.send(result);
      } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    app.get("/pets/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const result = await petCollection.findOne({
          _id: new ObjectId(id),
        });
        res.send(result);
      } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    app.post("/add-pet", async (req, res) => {
      try {
        console.log("headers in the post ", req.headers);
        const newProduct = req.body;
        const result = await petCollection.insertOne(newProduct);
        res.send(result);
      } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    // Delete API
    app.delete("/deletepets/:id", async (req, res) => {
      try {
        const id = req.params;
        console.log(id);
        const query = { _id: new ObjectId(id) };
        const result = await petCollection.deleteOne(query);
        res.send(result);
      } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    });

    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
