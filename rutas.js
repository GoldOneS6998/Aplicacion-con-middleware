const { Router } = require("express");
const { FechaHora, saludo } = require("./middlewares");

const router = Router();

router.get("/", (req, res) => {
    console.log("Entrando a la página principal");
    res.send("Bienvenido a la página principal");
});

for (const numero of [1, 2]) {
    router.get("/ruta" + numero, FechaHora, saludo, (req, res) => {
        res.send("Estás en la Ruta " + numero);
    });
}

// La tercera ruta permite comparar la misma respuesta sin registro intermedio.
router.get("/ruta3", (req, res) => {
    res.send("Estás en la Ruta 3");
});

module.exports = router;
