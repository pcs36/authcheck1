import multer from 'multer';

// file upload setup from multer
const fileStorageEngine = multer.diskStorage({
    destination: function (request, file, cb) {
        cb(null, 'fileUload')
    },
    filename: function (request, file, cb) {
        cb(null, Date.now() + '--' + file.originalname)
    }
})
const upload = multer({ storage: fileStorageEngine })

export default { upload }