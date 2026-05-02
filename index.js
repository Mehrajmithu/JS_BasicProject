import express from 'express';
import bodyParser from 'body-parser';

const app= express();
const PORT=5000;

app.use(bodyParser.json());

app.get('/', (req,res)=>{

     console.log("Hello World");
     res.send("Hello World");
});

app.listen(PORT, ()=>

console.log(`Server running on port: https://localhost: ${PORT}`)
);