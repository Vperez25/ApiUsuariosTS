import express from "express";
import indexRoutes from "./routes/index.routes";
import usersRoutes from "./routes/users.routes";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/", indexRoutes);
app.use("/users", usersRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
