const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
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
        app.post('/users', (req,res)=>{
            const newUser=req.body;
            console.log("New User info: ",newUser);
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