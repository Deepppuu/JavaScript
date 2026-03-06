const express=require('express')
const fs=require('fs')

const app=express();
const port=2000;

function readHTML(filePath)
{
    try{
        return fs.readFileSync(filePath,'utf-8')
    }
    catch
    {
        console.error("Error Reading file")
        return '<h1>Error loading File</h1>'
    }
}

app.get('/',(req,res)=>res.json({name:"Welocome to home page"}));
app.get('/contact',(req,res)=>res.send(readHTML('./contact.html')));
app.listen(port,()=>console.log(`Server is running on port ${port}`));




