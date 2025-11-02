const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, CURSOR_FLAGS, ObjectId } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://simpleDbUser:OzfNDgDrL5W1LrAT@cluster0.pr7icaj.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const smartDealsDB = client.db("smartDealsDB");
    const usersCollection  = smartDealsDB.collection("users");
    const productsCollection = smartDealsDB.collection("products");

    // user related apis

    app.get("/users", async (req, res) => {
      const cursor = usersCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });
    app.get("/users/:userId", async (req, res) => {
      const id = req.params.userId;
      const query = { _id: new ObjectId(id) };
      const result = await usersCollection.findOne(query);
      res.send(result);
    });

    app.post("/users", async (req, res) => {
      const newUser = req.body;
      const result = await usersCollection.insertOne(newUser);
      res.send(result);
    });

    app.patch("/users/:userId", async (req, res) => {
      const id = req.params.userId;
      const updatedUser = req.body;
      const query = { _id: new ObjectId(id) };
      const update = {
        $set:{
          name:updatedUser.name,
          price:updatedUser.price
        }
      }
      const option = {};
      const result = await usersCollection.updateOne(query, update,option);
      res.send(result);
    });

    app.delete("/users/:userId", async (req, res) => {
      const id = req.params.userId;
      const query = { _id: new ObjectId(id) };
      const result = await usersCollection.deleteOne(query);
      res.send(result);
    });

    // product related apis
    app.get("/products", async (req, res) => {
      const cursor = productsCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });
    app.get("/products/:productId", async (req, res) => {
      const id = req.params.productId;
      const query = { _id: new ObjectId(id) };
      const result = await productsCollection.findOne(query);
      res.send(result);
    });

    app.post("/products", async (req, res) => {
      const product = req.body;
      const result = await productsCollection.insertOne(product);
      res.send(result);
    });

    app.patch("/products/:productId", async (req, res) => {
      const id = req.params.productId;
      const updatedProduct = req.body;
      const query = { _id: new ObjectId(id) };
      const update = {
        $set:{
          name:updatedProduct.name,
          price:updatedProduct.price
        }
      }
      const option = {};
      const result = await productsCollection.updateOne(query, update,option);
      res.send(result);
    });

    app.delete("/products/:productId", async (req, res) => {
      const id = req.params.productId;
      const query = { _id: new ObjectId(id) };
      const result = await productsCollection.deleteOne(query);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("My server is comming very soooon.....");
});

app.listen(port, () => {
  console.log(`The server is running on port ${port}`);
});
