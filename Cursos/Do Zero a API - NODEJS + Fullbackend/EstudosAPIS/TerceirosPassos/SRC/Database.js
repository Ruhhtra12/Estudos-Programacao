const {Sequelize} = require("sequelize")

class Database{
    constructor(){
        this.init()
    }
    init(){
        this.Xamp = new Sequelize({
            database: "terceirospassos",
            host:"localhost",
            username:"root",
            dialect:"mysql",
            password: "",
        })
    }
}

module.exports = new Database()