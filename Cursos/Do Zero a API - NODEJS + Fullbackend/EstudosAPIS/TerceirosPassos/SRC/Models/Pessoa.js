const database = require("../Database.js")

class User{
    constructor() {
        this.model = database.Xamp.define("users" ,{
            id: {
                type: database.Xamp.Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            name:{
                type: database.Xamp.Sequelize.STRING
                    },
            email: {
                type: database.Xamp.Sequelize.STRING,
                unique: true,
                },
            password: {
                type: database.Xamp.Sequelize.STRING,
                
                }
            })
        }
}

module.exports = User