import epress from 'express';

import UserSchema from '../models/users.modle.js'
import BankDetailsSchma from '../models/users.bankdetails.model.js'

import jwt from 'jsonwebtoken'
const secretKeyValue = 'secretKeyValue'

const getAllUsers = (request, response) => {
    UserSchema.getAllUsers((error, responseData) => {
        if (error) {
            response.send({ status: 500, success: false, message: "Error in fetching user Data" })
        } else {
            response.send({ status: 200, success: true, message: "user Data fetched successfully", data: responseData })
        }
    })
}

const getUsersById = (request, response) => {
    UserSchema.getUsersById(request.params.id, (error, responseData) => {
        if (error) {
            response.send({ status: 500, success: false, message: "Error in fetching user Data" })
        } else {
            response.send({ status: 200, success: true, message: "user Data fetched successfully", data: responseData })
        }
    })
}

const deleteUsersById = ((request, response) => {
    UserSchema.deleteUserById(request.params.id, (error, responseData) => {
        if (error) {
            response.send({ status: 500, success: false, message: "Something went to wrong", data: error })
        } else {
            response.send({ status: 200, success: true, message: "user deleted successfully", data: responseData })
        }
    })
})

const updateUsersById = ((request, response) => {
    const userUpdateData = new UserSchema(request.body)
    //Check null
    if (request.body.constructor === Object && Object.keys(request.body).length === 0) {
        response.send(400).send({ success: false, message: "Please check field" })
    } else {
        UserSchema.updateUsersById(request.params.id, userUpdateData, (error, responseData) => {
            if (error) {
                response.send({ status: 500, success: false, message: "Something went to wrong", data: error })
            } else {
                response.send({ status: 200, success: true, message: "user data updated successfully", data: responseData })
            }
        })
    }
})

/* const adduser = ((request, response) => {
    //for single image
    // const filePath = request.file ? request.file.path : null;
    // for multiple image
    const files = request.files;
    const filePaths = files ? files.map(file => file.path) : [];

    let objectData = JSON.parse(request.body.user)
    
    const userData = {
        first_name: objectData.first_name,
        middle_name: objectData.middle_name,
        last_name: objectData.last_name,
        contact_no: objectData.contact_no,
        email_id: objectData.email_id,
        status: 1,
        is_deleted: 1,
        salary: objectData.salary,
        // image_path: filePath,
        image_path: JSON.stringify(filePaths),
        created_at: new Date(),
        updated_at: new Date()
    };
   
    //bank_account_no:objectData.bank_account_no,
    
    const createNewUser = new UserSchema(userData)
    if (request.body.constructor === Object && Object.keys(request.body).length === 0) {
        response.send(400).send({ success: false, message: "Please check your data" })
    } else {
        UserSchema.createuser(createNewUser, (error, responseData) => {
            if (error) {
                response.send({ status: 500, success: false, message: "Something went to wrong", data: error })
            } else {
                response.send({ status: 200, success: true, message: "user created successfully", data: responseData })
                
            }
        })
    }
}) */

// insert data for multiple database

const adduser = ((request, response) => {

    console.log("request---------------", request)
    //for single image
    // const filePath = request.file ? request.file.path : null;
    // for multiple image
    const files = request.files;
    const filePaths = files ? files.map(file => file.path) : [];

    let objectData = JSON.parse(request.body.user)

    const userData = {
        first_name: objectData.first_name,
        middle_name: objectData.middle_name,
        last_name: objectData.last_name,
        contact_no: objectData.contact_no,
        email_id: objectData.email_id,
        status: 1,
        is_deleted: 1,
        salary: objectData.salary,
        // image_path: filePath,
        image_path: JSON.stringify(filePaths),
        created_at: new Date(),
        updated_at: new Date()
    };

    //bank_account_no:objectData.bank_account_no,

    const createNewUser = new UserSchema(userData)
    if (request.body.constructor === Object && Object.keys(request.body).length === 0) {
        response.send(400).send({ success: false, message: "Please check your data" })
    } else {
        UserSchema.createuser(createNewUser, (error, responseData) => {
            if (error) {
                response.send({ status: 500, success: false, message: "Something went to wrong", data: error })
            }

            const createNewUserId = responseData.insertId

            const bankData = {
                user_id: createNewUserId,
                bank_ac_number: objectData.bank_account_no,
                create_at: new Date()
            }

            const userBankDetails = new BankDetailsSchma(bankData)

            BankDetailsSchma.createUserBankDeails(userBankDetails, (errorBank, responseBank) => {
                if (errorBank) {
                    response.send({ status: 500, success: false, message: "Something went to wrong for bank details", data: errorBank })
                } else {
                    response.send({
                        status: 200,
                        success: true, message:
                            "user details upload with bank details successfully",
                        userData: responseData,
                        bankData: responseBank,
                    })
                    /* response.send(200).send({
                        succcess: true,
                        message: "user details upload with bank details successfully",
                        userData: responseData,
                        bankData: responseBank, 
                    }) */
                }
            })

        })
    }
})

const loginUser = ((request, response) => {
    console.log("request.body-------", request.body)
    const { email, password } = request.body;

    UserSchema.getUserForLogin(email, password, (error, responseData) => {
        if (error) {
            response.send({ status: 404, success: false, message: "User not found", data: error })
        } else {
            console.log("responseData----111--", responseData.length)
            if (responseData && responseData.length === 1) {
                jwt.sign({ logingUserData: responseData.RowDataPacket }, secretKeyValue, { expiresIn: '10300s' }, (error, token) => {
                    if (error) {
                        return response.status(500).json({ error: "Token generation failed" });
                    } else {
                        response.json({
                            token,
                            data: responseData
                        })
                    }

                })
            } else {
                return response.status(500).json({ error: "Token generation failed" });
            }
            // response.send({ status: 200, success: true, message: "user login successfully", data: responseData })
        }
    })
})


export default { getAllUsers, getUsersById, deleteUsersById, updateUsersById, adduser, loginUser }



