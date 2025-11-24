// Controllers
const User = require("./controllers/user");
const Video = require("./controllers/video");

module.exports = (server) => {
  server.post("/api/login", User.logUserIn);

  server.delete("/api/logout", User.logUserOut);

  server.get("/api/user", User.sendUserInfo);

  server.put("/api/user", User.updateUser);

  server.get("/api/videos", Video.getVideos);

  server.post("/api/upload-video", Video.uploadVideo);

  server.patch("/api/video/extract-audio", Video.extractAudio);

  server.put("/api/video/resize", Video.resizeVideo);

  server.get("/get-video-asset", Video.getVideoAsset);
};
