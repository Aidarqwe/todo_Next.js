const Task = require("../db/models/Task");
const Category = require("../db/models/Category");

const TaskService = {
    async getAll() {
        return Task.findAll({ include: { model: Category, attributes: ["id", "name"] } });
    },

    async create({ title, categoryId }) {
        return Task.create({ title, categoryId });
    },

    async updateCompletion({ id, completed }) {
        const task = await Task.findByPk(id);
        if (!task) throw new Error("Task not found");
        task.completed = completed;
        return task.save();
    },

    async delete(id) {
        const task = await Task.findByPk(id);
        if (!task) throw new Error("Task not found");
        return task.destroy();
    },
};

module.exports = TaskService;
