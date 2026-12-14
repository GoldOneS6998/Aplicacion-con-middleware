function FechaHora(req, res, next) {
    console.log("Fecha y hora de entrada", new Date());
    next();
}

function saludo(req, res, next) {
    console.log("Solicitud recibida en", req.path);
    next();
}

module.exports = { FechaHora, saludo };
