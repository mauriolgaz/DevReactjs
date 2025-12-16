const express=require("express")
const mysql=require("mysql2")

const app=express()

const dbConnetion=mysql.createConnection({
    host:'localhost',
    user:'root', 
    password:'', 
    database:'backend'
})
dbConnetion.connect(err=>{
    if(err){
        console.log('Erreur de la connexion à la bd MYSQL'+err.stack)
        return
    }
    console.log("Connexion réussie à la base de donnée MYSQL (ID:"+dbConnetion.threadId+')')
})

app.set('db', dbConnetion)

app.get('/role', (req, res)=>{
    const db=app.get("db")

    // Requête pour selectionner tout les rôles 
    const sql="SELECT * FROM role"

    db.query(sql, (err, resultat)=>{
        if(err){
            return res.status(500).json({err:"Erreur lors de la récupération des rôles !",
                details:err.message
            })
        }
        // Réponse en cas de succès 
        res.status(200).json(resultat)
    })
})

app.use((req, res, next)=>{
    res.json({message:"Connnexion à la base de données a réussie"})
    next()
})

app.use(express.json())

// Midellware pour la gestion de rôle
app.post('/role', (req, res)=>{
    // Récupérer l'objet de la connexion attachée
    const db=app.get('db')

// Récupérer les données envoyer par le client
const {name, description}=req.body

if(!name){
    return res.status(400).json({ error: "Le champ 'name' est requis." });
}
 
// Requête pour insérer de nouveau role
const sql='INSERT INTO role (name, description) VALUES (?, ?)'

// Exécution de la requête
db.query(sql, [name, description], (err, result)=>{
    if(err){
        return res.status(500).json({error:"Erreur lors de l'insertion du rôle !", 
            details:err.message
        })
    }
// Réponse en cas de succès
    res.status(201).json({message:"Rôle ajouté avec succès", 
        id_role:result.insertId
    })
})
})

app.get('/', (req, res)=>{
    res.json({message:"API rôle: Ok. Utilisez /rôle pour get et /rôle pour post"})
})

module.exports=app
