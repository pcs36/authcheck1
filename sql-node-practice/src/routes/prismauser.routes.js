import express from 'express';
import prismauserController from '../controllers/prismauser.controller.js'

import imageUpload from "../helper/imageUpload.js"

const router = express.Router();

router.get('/', prismauserController.getAllPrismaUser)
router.get('/:id', prismauserController.getuserwisePrismaUser)
router.post('/prismaadduser', prismauserController.insertAddPrismaUser)
router.post('/prismaadduserwithfile', imageUpload.upload.array('image', 10), prismauserController.insertAddPrismaUserWithFile)
router.put('/:id', prismauserController.updatePrismaUser)
router.delete('/:id', prismauserController.deletePrismaUser)


export default router