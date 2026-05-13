const express = require("express")
const cors = require("cors")
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


const app = express()
const port = 7001
const secretKey="my-food"

app.use(cors())
app.use(express.json())


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb://harikaran70037_db_user:2005@ac-fsd0qqw-shard-00-00.oy4abd6.mongodb.net:27017,ac-fsd0qqw-shard-00-01.oy4abd6.mongodb.net:27017,ac-fsd0qqw-shard-00-02.oy4abd6.mongodb.net:27017/?ssl=true&replicaSet=atlas-1thkbl-shard-0&authSource=admin&appName=Cluster0";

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
    const collections = client.db("raju").collection("products")

    app.post("/post",async(req,res)=>{
      const data = req.body
      const result = await collections.insertOne(data)
      res.send(result)
    })

    app.get ("/getin",async(req,res)=>{
      const result = await collections. find().toArray()
      res.send(result)
    })

    app.get ("/getid/:id",async(req,res)=>{
      const id = req.params.id
      const datas = {_id:new ObjectId(id)}
      const result = await collections.findOne(datas)
      res.send(result)
    })

    app.delete("/deleteid/:id",async(req,res)=>{
      const id = req.params.id
      const datas={_id:new ObjectId(id)}
      const result = await collections.deleteOne(datas)
      res.send(result)
    })

    app.patch("/edit/:id",async(req,res)=>{
      const id = req.params.id
      const datas={_id:new ObjectId(id)}
      const data=req.body

      const changedata={
        $set:{
          ...data
        }
      }


      const result=await collections.updateOne(datas,changedata)
      res.send(result)
    })


        
             const usersCollection = client.db("hari").collection("users");
        
            app.post('/registers', async (req, res) => {
              try {
                const { username, password } = req.body;
        
        
                const existingUser = await usersCollection.findOne({ username });
        
                if (existingUser) {
                  return res.status(400).json({ message: "User alreadyyy exists" });
                }
        
        
                const hashedPassword = await bcrypt.hash(password, 10);
                await usersCollection.insertOne({ username, password: hashedPassword });
        
        
                res.status(201).json({ message: "User registered successfully" });
                console.log("User registered:", username);
              } catch (error) {
                res.status(500).json({ message: "Error registering user", error });
              }
            });
        
        
            app.post('/login', async (req, res) => {
                try {
                  const { username, password } = req.body;
        
        
                  const user = await usersCollection.findOne({ username });
        
                  if (!user) {
                    return res.status(401).json({ message: "User not found. Please register." });
                  }
        
        
                  const isValidPassword = await bcrypt.compare(password, user.password);
        
                  if (!isValidPassword) {
                    return res.status(401).json({ message: "Invalid password" });
                  }
        
        
                  const token = await jwt.sign({ username }, secretKey, { expiresIn: '1h' });
                  
                  res.json({ token });
                  // console.log("User logged in:", username);
                } catch (error) {
                  res.status(500).json({ message: "Error logging in", error });
                }
            });
        
        
            app.post('/verifyToken', (req, res) => {
        
                const token = req.headers.authorization?.split(' ')[1];
        
                if (!token) {
                  return res.status(401).json({ valid: false, message: 'No token provided' });
                }
        
        
                jwt.verify(token, secretKey, (err, decoded) => {
                  if (err) {
                    return res.status(401).json({ valid: false, message: 'Invalid or expired token' });
                  }
                  res.json({ valid: true, username: decoded.username });
                });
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


app.listen(port,()=>{
    console.log(`backend ${port}`)
})

