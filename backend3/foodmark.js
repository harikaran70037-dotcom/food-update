const express = require ("express")
const cors = require("cors")

const app = express ()
const port = 7005

app.use(cors())
app.use(express.json())



const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb://harikaran70037_db_user:hari2005@ac-vfoebky-shard-00-00.p5uxgbk.mongodb.net:27017,ac-vfoebky-shard-00-01.p5uxgbk.mongodb.net:27017,ac-vfoebky-shard-00-02.p5uxgbk.mongodb.net:27017/?ssl=true&replicaSet=atlas-10535j-shard-0&authSource=admin&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.listen(port,()=>{
    console.log(`backend is running ${port}`)
})
