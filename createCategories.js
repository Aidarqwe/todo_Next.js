const Category = require("./src/db/models/Category");

const categories = ["Work", "Personal", "Shopping", "Study"];

async function createCategories() {
    try {
        for (const name of categories) {
            await Category.findOrCreate({ where: { name } });
        }
        console.log("Categories created!");
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

createCategories();
