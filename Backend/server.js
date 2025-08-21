const express = require('express')
const cors =    require('cors')

const app = express()

app.use(cors())

//API Route/URL
app.get("/", (req,res)=>{
    res.send('Hello from the Cloud with Mern')
});

app.listen(5000, ()=>{
    console.log("Server is running at htpp://localhost:5000")
})