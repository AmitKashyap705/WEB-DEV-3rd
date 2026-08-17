const express = require("express");
const app = express();

const packages = require("./Data/tour");

app.get('/',(req,res)=>{
    res.send('hello world');
});

app.get("/packages",(req,res)=>{
    res.json(packages);
});

app.get("/packages/:id",(req,res)=>{
    const packageId = parseInt(req.params.id);
    const selectedPackage = packages.find(pkg => pkg.id === packageId);
    if(!selectedPackage){
        return res.status(404).json({message:"Package not found"});
    }
    res.json(selectedPackage);
});

app.listen(3000,()=>{
    console.log("server is running on port 3000");  
});
0