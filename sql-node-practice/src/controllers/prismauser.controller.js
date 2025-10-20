import prismaUserModel from '../models/prismauser.model.js';

// method 1
const getAllPrismaUser = async (req, resp) => {
    try {
        const users = await prismaUserModel.getAllPrismaUserModel();
        resp.send({
            status: 200,
            success: true,
            message: "data fetch successfully",
            data: users
        })
    } catch (err) {
        resp.send({
            status: 500,
            success: false,
            message: "something went to wrong",
            data: err
        })
    }
}

const getuserwisePrismaUser = async (req, resp) => {
    try {
        const users = await prismaUserModel.getuserwisePrismaUserModel(req);
        if (!users) {
            return resp.status(404).send({
                success: false,
                message: "Check user id",
                data: null
            });
        }

        resp.send({
            status: 200,
            success: true,
            message: "data fetch successfully",
            data: users
        })
    } catch (err) {
        resp.send({
            status: 500,
            success: false,
            message: "something went to wrong",
            data: err
        })
    }
}



//method 2
/* const getAllPrismaUser = (req, resp) => {
    prismaUserModel.getAllPrismaUserModel((error, result) => {
        if (error) {
            resp.send({status:500, success: false, message: "something went to wrong", data: error})
        } else {
            resp.send({status:200, success:true, message: "data fetch successfully", data: result})
        }
    })
} */

const updatePrismaUser = async (req, resp) => {
    const { params, body } = req
    try {
        const users = await prismaUserModel.updatePrismaUserModel(params, body);

        if (!users) {
            return resp.status(404).send({
                success: false,
                message: "Check user id",
                data: null
            });
        }

        resp.send({
            status: 200,
            success: true,
            message: "Data updated successfully",
            data: users
        })
    } catch (err) {
        resp.send({
            status: 500,
            success: false,
            message: "something went to wrong",
            data: err
        })
    }
}

const insertAddPrismaUser = async (req, resp) => {
    try {
        const addUser = await prismaUserModel.insertAddPrismaUserModel(req.body);
        if (!addUser) {
            return resp.send({
                status: 400,
                success: false,
                message: "Email already exists",
                data: null
            });
        }

        resp.send({
            status: 200,
            success: true,
            message: "data insert successfully",
            data: addUser
        })
    } catch (err) {
        resp.send({
            status: 500,
            success: false,
            message: "something went to wrong",
            data: err
        })
    }
}

const insertAddPrismaUserWithFile = async (req, resp) => {
    try {
        const addUser = await prismaUserModel.insertAddPrismaUserWithFileModel(req)

        console.log("addUser---------", addUser);

        if (!addUser) {
            return resp.send({
                status: 400,
                success: false,
                message: "Email already exists",
                data: null
            });
        }

        resp.send({
            status: 200,
            success: true,
            message: "data insert successfully",
            data: addUser
        })
    } catch (err) {
        resp.send({
            status: 500,
            success: false,
            message: "something went to wrong",
            data: err
        })
    }
}

const deletePrismaUser = async (req, resp) => {
    const { params } = req
    try {
        const users = await prismaUserModel.deletePrismaUserModel(params);

        if (!users) {
            return resp.send({
                status: 200,
                success: false,
                message: "Check user id",
                data: null
            });
        }

        resp.send({
            status: 200,
            success: true,
            message: "Data deleted successfully",
            data: users
        })
    } catch (err) {
        resp.send({
            status: 500,
            success: false,
            message: "something went to wrong",
            data: err
        })
    }
}

export default { getAllPrismaUser, insertAddPrismaUser, updatePrismaUser, deletePrismaUser, insertAddPrismaUserWithFile, getuserwisePrismaUser }