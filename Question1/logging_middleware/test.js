const Log = require("./logger");

async function run() {

    await Log(
        "backend",
        "info",
        "middleware",
        "Application Started"
    );

}

run();