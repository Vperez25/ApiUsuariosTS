const express = require("express");
const indexRoutes = require("./routes/index.routes");
const usersRoutes = require("./routes/users.routes");
const app = express();

const PORT = 3000;

app.use(express.json());

app.use("/", indexRoutes);
app.use("/users", usersRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

