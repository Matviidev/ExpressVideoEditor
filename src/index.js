const express = require("express");
const { authenticate, serverIndex } = require("./middleware/index.js");
const apiRouter = require("./router.js");
const path = require("path");

const PORT = 8060;
const server = express();

(async () => {
  const cpeak = await import("cpeak");
  const parseJSON = cpeak.default.parseJSON || cpeak.default;

  server.use(express.static(path.join(__dirname, "../public")));

  server.use(parseJSON);

  server.use(authenticate);
  server.use(serverIndex);

  apiRouter(server);

  server.use((error, req, res, next) => {
    if (error && error.status) {
      res.status(error.status).json({ error: error.message });
    } else {
      console.error(error);
      res.status(500).json({
        error: "Sorry, something unexpected happened from our side.",
      });
    }
  });

  server.listen(PORT, () => {
    console.log(`Server has started on port ${PORT}`);
  });
})();
