const ServicesImport = require("../Services/Pessoa")

const Services = new ServicesImport()

class ControllerPessoa{
    async PegarTodos(Req,Res){        
        try{
            const busca = await Services.PegarTodos()
            Res.status(200).send({busca})}
        catch(Error){
            console.error("Não foi possível pegar todos")                
            Res.status(500).send({
                Error: Error.message
            })
        }
    } 
    async PegarUm(Req,Res){        
        try{
            const Id = Req.params.Id
            const Busca = await Services.PegarUm(Id)
            Res.status(200).send({Busca})}
        catch(Error){
            console.error("Não foi possivel pegar um")                
            Res.status(500).send({
                Error: Error.message
            })
        }
    }
    async AdicionarElemento(Req,Res){        
        try{
            const Elemento = Req.body
            await Services.AdicionarElemento(Elemento)
            Res.status(200).send(Elemento)}
        catch(Error){
            console.error("Add")                
            Res.status(500).send({
                Error: Error.message
            })
        }
    }
    async AtualizarElemento(Req,Res){        
        try{
            const id = Req.params.Id
            const Elemento = Req.body
            await Services.AtualizarElemento(id, Elemento)
            Res.status(200).send(Elemento)}
        catch(Error){
            console.error("Attt")                
            Res.status(500).send({
                Error: Error.message
            })
        }
    }
    async DeletarElemento(Req,Res){
        try{
            const id = Req.params.Id
            const Elemento = await Services.DeletarElemento(id)
            Res.status(200).send(Elemento)
        }
        catch(Error){
            Res.status(500).send({
                Error: Error.message
            })
        }
    }
    
}

module.exports = ({
    ControllerPessoa
})