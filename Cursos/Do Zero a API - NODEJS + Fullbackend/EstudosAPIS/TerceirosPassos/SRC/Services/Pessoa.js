const models = require("../Models/Pessoa")

const User = new models

class Services {
    async PegarTodos(){
        const dados = await User.model.findAll()
        return dados
    }

    async PegarUm(Id){
        const dados = await User.model.findByPk(Id)
        return dados
    }
    
    async AdicionarElemento(Elemento){
        const name = Elemento.name
        const password = Elemento.password
        const email = Elemento.email
        const criado = await User.model.create({
            name: name,
            password: password,
            email: email
        })
        return criado.id

    }
    async AtualizarElemento(id,Elemento){
        const name = Elemento.name
        const password = Elemento.password
        const email = Elemento.email
        const antigo = await User.model.findByPk(id)
        const atualizado = await antigo.update({
            name: name,
            password: password,
            email: email
        })
        return atualizado

    }
    async DeletarElemento(Id){
        const Elemento = await User.model.findByPk(Id)
        if(Elemento == []){
            throw new Error("Não existe esse valor")
        }
        console.log(Elemento)
        return Elemento
    }}

module.exports =  Services