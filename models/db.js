const Sequelize = require('sequelize')

const sequelize = new Sequelize('postapp', 'root', 'comercial258', {
    host: "localhost",
    port: 3307,
    dialect: 'mysql'
})


module.exports = {
    Sequelize: Sequelize,
    sequelize: sequelize
}