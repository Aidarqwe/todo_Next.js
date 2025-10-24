const { DataTypes } = require("sequelize");
const sequelize = require("../config.js");
const Category = require("./Category");

const Task = sequelize.define("Task", {
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    completed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
});

Category.hasMany(Task, { foreignKey: "categoryId" });
Task.belongsTo(Category, { foreignKey: "categoryId" });

module.exports = Task;
