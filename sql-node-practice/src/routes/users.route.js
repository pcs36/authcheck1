import express from 'express';
import userController from "../controllers/users.controller.js";

import multer from 'multer';

import jwt from 'jsonwebtoken'
const secretKeyValue = 'secretKeyValue'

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

const router  = express.Router();

//All Users
router.get('/', userController.getAllUsers);

// Users by ID
router.get('/:id', userController.getUsersById);

// User delete by ID
router.delete('/:id', userController.deleteUsersById);

// update User data by ID
router.put('/:id', userController.updateUsersById);

//insert new data
// for single image
// router.post('/adduser', upload.single('image', 10), userController.adduser);
// for multiple image
router.post('/adduser', upload.array('image', 10), userController.adduser);

router.post('/loginUser', userController.loginUser)



export default router;
