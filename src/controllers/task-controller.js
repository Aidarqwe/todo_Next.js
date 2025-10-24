const TaskService = require("../services/task-service");

const TaskController = {
    async getTasks(req, res) {
        try {
            const tasks = await TaskService.getAll();
            res.status(200).json({ success: true, data: tasks });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async createTask(req, res) {
        try {
            const { title, categoryId } = req.body;
            if (!title || !categoryId) {
                return res.status(400).json({ success: false, message: "Title and categoryId required" });
            }
            const task = await TaskService.create({ title, categoryId });
            res.status(201).json({ success: true, data: task });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async updateTask(req, res) {
        try {
            const { id, completed } = req.body;
            if (id === undefined || completed === undefined) {
                return res.status(400).json({ success: false, message: "id and completed required" });
            }
            const task = await TaskService.updateCompletion({ id, completed });
            res.status(200).json({ success: true, data: task });
        } catch (err) {
            res.status(404).json({ success: false, message: err.message });
        }
    },

    async deleteTask(req, res) {
        try {
            const { id } = req.body;
            if (!id) return res.status(400).json({ success: false, message: "id required" });
            await TaskService.delete(id);
            res.status(200).json({ success: true, message: "Task deleted" });
        } catch (err) {
            res.status(404).json({ success: false, message: err.message });
        }
    },
};

module.exports = TaskController;
