const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@abdulhalim.7yzjk6t.mongodb.net/?retryWrites=true&w=majority&appName=AbdulHalim`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // await client.connect();
    const GroupsCollection = client.db('groupsDB').collection('groups')

    app.get('/groups', async (req, res) => {
      const result = await GroupsCollection.find().toArray();
      res.send(result);
    })

    app.get('/groups/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await GroupsCollection.findOne(query);
      res.send(result);
    })

    app.post('/groups', async (req, res) => {
      const newGroup = req.body;
      const result = await GroupsCollection.insertOne(newGroup);
      res.send(result);
    })

    app.put('/groups/:id', async (req, res) => {
      const id = req.params.id;
      const filter = { _id:new ObjectId(id)};
      const options = { upsert: true };
      const upDatedGroup = req.body;
      const updatedDoc = {
        $set: upDatedGroup
      }
      const result = await GroupsCollection.updateOne(filter, updatedDoc, options);
      res.send(result);
    })

    app.delete('/groups/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await GroupsCollection.deleteOne(query);
      res.send(result);
    })

    // await client.db("admin").command({ ping: 1 });
    // console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
  }
}
run().catch(console.dir);




app.get('/', (req, res) => {
  res.send('server side is runing');
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})