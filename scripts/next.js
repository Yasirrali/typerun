const { setServers } = require("node:dns");

setServers(["1.1.1.1", "1.0.0.1"]);
require("next/dist/bin/next");
