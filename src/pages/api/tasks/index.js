import sequelize from "../../../db/config.js";
import TaskController from "../../../controllers/task-controller";

export default async function handler(req, res) {
    await sequelize.authenticate();

    if (req.method === "GET") return TaskController.getTasks(req, res);
    if (req.method === "POST") return TaskController.createTask(req, res);
    if (req.method === "PUT") return TaskController.updateTask(req, res);
    if (req.method === "DELETE") return TaskController.deleteTask(req, res);

    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
}
