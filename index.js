const express = require("express");
const app = express();
const rutas = require("./rutas");

app.use("/", rutas);

if (require.main === module) {
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log("Servidor en http://localhost:" + port));
}

module.exports = app;
