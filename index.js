const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
//simpleDBUser
//pass1234
const app =express()
app.use(cors());
app.use(express.json())

const uri = "mongodb+srv://simpleDBUser:pass1234@cluster0.4ixf7cc.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
async function run() {
    try {
        await client.connect()
        //add database api here
        const usersDB=client.db('usersDB');
        const usersCollection = usersDB.collection('users');
        app.post('/users', async(req,res)=>{
            const newUser=req.body;
           const result= await usersCollection.insertOne(newUser);
            console.log("New User info: ",newUser);
            res.send(result);
        })
        app.get('/users', async (req, res)=>{
            const cursor=usersCollection.find();
            const allUsers = await cursor.toArray();
           // console.log("All Users: ",allUsers)
            res.send(allUsers);
        })
         app.get('/users/:id', async(req,res)=>{
            const id = req.params.id;
            console.log("ID to get: ", id)
            const query = {_id:new ObjectId(id)};
            const result = await usersCollection.findOne(query);
            console.log(result);
            res.send(result);
            //console.log("Delete url");
        })
        app.put('/users/:id', async(req,res)=>{
            const id = req.params.id;
            const updatedUser=req.body;
            
            console.log("ID to update: ", id)
            const query = {_id:new ObjectId(id)};
            const result = await usersCollection.deleteOne(query);
            res.send(result);
            //console.log("Delete url");
        })
        app.delete('/users/:id', async(req,res)=>{
            const id = req.params.id;
            console.log("ID to delete: ", id)
            const query = {_id:new ObjectId(id)};
            const result = await usersCollection.deleteOne(query);
            res.send(result);
            //console.log("Delete url");
        })
        
        await client.db('admin').command({ping:1})
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally {
       // await client.close()
    }
}
const port = process.env.PORT||3000



app.get('/', (req, res)=> {
    res.send("Simple crud server is running");
})

app.listen(port, ()=>{
    console.log("Running on port ", port)
})

run().catch(console.dir);