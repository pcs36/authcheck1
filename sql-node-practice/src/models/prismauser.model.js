import { json } from 'express';

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient();

//method 1
const getAllPrismaUserModel = async () => {
    return await prisma.user.findMany({
        include: {
            userBank: {
                select: {
                    id: true,
                    bank_ac_number: true
                }
            },
            userPost: true
        }
    });
}

const getuserwisePrismaUserModel = async (req) => {

    const existUser = await prisma.user.findFirst({ where: { id: parseInt(req.params.id) } })

    if (!existUser) {
        return null
    }

    return await prisma.user.findMany({
        where: { id: parseInt(req.params.id) },
        include: {
            userBank: true,

            userPost: true
        }
    });
}

///


//method 2
/* const getAllPrismaUserModel = async (result) => {
    try {
        const users = await prisma.user.findMany();
        result(null, users);
    } catch (err) {
        result(err, null);
    }
} */



const updatePrismaUserModel = async (params, body) => {

    // console.log("updatePrismaUserModel----", params, body)

    // const { name, email, password } = body;
    const updatedObj = {}

    if (body.name) {
        updatedObj.name = body.name
    }
    if (body.email) {
        updatedObj.email = body.email
    }
    if (body.password) {
        updatedObj.password = body.password
    }

    const existUser = await prisma.user.findFirst({ where: { id: parseInt(params.id) } })

    if (!existUser) {
        return null
    }

    const updatedUserData = await prisma.user.update({
        where: { id: parseInt(params.id) },
        data: updatedObj
    })
    return updatedUserData;
}

const deletePrismaUserModel = async (params) => {

    const existUser = await prisma.user.findFirst({ where: { id: parseInt(params.id) } })

    if (!existUser) {
        return null
    }

    const deleteUserData = await prisma.user.delete({
        where: { id: parseInt(params.id) },
    })
    return deleteUserData;
}


// without file
const insertAddPrismaUserModel = async (postData) => {

    const { name, email, password } = postData;
    const existUser = await prisma.user.findFirst({ where: { email } })

    if (existUser) {
        return null
    }

    const insertData = await prisma.user.create({
        data: {
            name, email, password
        }
    })
    return insertData;
}

// with file
const insertAddPrismaUserWithFileModel = async (postData) => {
    // console.log("insertAddPrismaUserWithFileModel----", postData)
    const files = postData.files;
    const filePaths = files ? files.map(file => file.path) : [];

    const addUserInputObj = JSON.parse(postData.body.user)

    // console.log("addUserInputObj----", addUserInputObj)

    const existUser = await prisma.user.findFirst({ where: { email_id: addUserInputObj.email_id } })

    if (existUser) {
        return null
    }

    const updatedObj = {
        first_name: addUserInputObj.first_name,
        middle_name: addUserInputObj.middle_name,
        last_name: addUserInputObj.last_name,
        contact_no: String(addUserInputObj.contact_no),
        email_id: addUserInputObj.email_id,
        status: 1,
        is_deleted: 1,
        salary: addUserInputObj.salary,
        isBlock: false,
        password: addUserInputObj.password,
        image_path: JSON.stringify(filePaths),
    }



    const insertData = await prisma.user.create({
        data: updatedObj
    })

    let insertBankData = null;
    let insertPostData = null;
    if (insertData.id) {
        const insertBankDetailsObj = {
            bank_ac_number: addUserInputObj.bank_account_no,
            user_id: insertData.id
        }
        insertBankData = await prisma.bank_details.create({
            data: insertBankDetailsObj
        })

        const insertPostDetailsObj = {
            title: "addUserInputObj.bank_account_no",
            content: "content post",
            user_id: insertData.id
        }
        insertPostData = await prisma.posts.create({
            data: insertPostDetailsObj
        })
    }

    const allData = {
        ...insertData,
        bankDetails: insertBankData,
        postDetails: insertPostData
    }
    console.log("allData-----------", allData)
    return allData;
}

export default { getAllPrismaUserModel, insertAddPrismaUserModel, updatePrismaUserModel, deletePrismaUserModel, insertAddPrismaUserWithFileModel, getuserwisePrismaUserModel }
