const util = require("util");
const path = require("path");
const multer = require("multer");
const helper=require("../helpers/config");

var storage = multer.diskStorage({

  destination: (req, file, callback) => {
    let path="./public/event_logo";

    if (req.uploadpath != "") {
      let uploadpath = req.uploadpath;
      uploadpath = uploadpath.substring(1);
      path = helper.uploadImageBasePath(req) + uploadpath;
      console.log("path", path)
    }
    callback(null, path);
    // callback(null, path.join(__dirname, 'public/generators'));
  },
  filename: (req, file, callback) => {
    const match = ["image/png", "image/jpeg", 'image/gif', 'image/bmp', 'image/webp', "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"];
   
    if (match.indexOf(file.mimetype) === -1) {
      var message = `${file.originalname} is invalid. Only accept png/jpeg,.`;
      return callback(message, null);
    }

    var filename = `${Date.now()}-bezkoder-${file.originalname}`;
    callback(null, filename);
  }
});

var uploadFiles = multer({ storage: storage }).array("files", 10);
var uploadFilesMiddleware = util.promisify(uploadFiles);
module.exports = uploadFilesMiddleware;