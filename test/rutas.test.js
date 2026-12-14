const test = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const app = require("../index");

test("Las rutas aplican ambos middlewares solo donde corresponde", async (t) => {
    const server = app.listen(0, "127.0.0.1");
    t.after(() => server.close());
    await once(server, "listening");
    const base = "http://127.0.0.1:" + server.address().port;
    const log = t.mock.method(console, "log", () => {});

    for (const n of [1, 2, 3]) {
        log.mock.resetCalls();
        const respuesta = await fetch(base + "/ruta" + n);
        assert.equal(respuesta.status, 200);
        assert.equal(await respuesta.text(), "Estás en la Ruta " + n);
        const mensajes = log.mock.calls.map((llamada) => llamada.arguments);
        assert.equal(mensajes.length, n === 3 ? 0 : 2);
        if (n !== 3) {
            assert.ok(mensajes[0][1] instanceof Date);
            assert.equal(mensajes[1][1], "/ruta" + n);
        }
    }
    assert.equal((await fetch(base + "/")).status, 200);
    assert.equal((await fetch(base + "/desconocida")).status, 404);
});
