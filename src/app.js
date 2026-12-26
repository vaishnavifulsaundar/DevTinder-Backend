const express = require('express');
const app = express();
const port = 3000;


app.listen(port);

app.use((req,res)=>{ 
res.send("Hello from server");
})

app.use("/",(req,res)=>{
    res.send("response is here!!!!");
});

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})