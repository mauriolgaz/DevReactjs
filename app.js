const express=require("express")

const app=express()

app.use((req, res, next)=>{
    res.json({message:"Requête recu"})
    next()
})
app.use((req, res, next)=>{
    res.status(201)
    next()
})

app.use((req, res, next)=>{
    console.log("Requête effectuée avec succès !")
})

module.exports=app