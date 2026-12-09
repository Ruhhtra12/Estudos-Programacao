const Express = require("express")
const app = Express()
const routers = require("./SRC/Routes/Pessoa")
const database = require("./SRC/Database.js")

app.use(Express.json())

app.use(routers)

database.Xamp
    .sync({force: false})
    .then(()=>{
       app.listen( 3000, ()=>{
        console.log(`Server rodando - Porta: 3000`)
    } )
    })
    .catch((e)=>{
        console.error("Nãp foi conectar com o DB")
    })
  