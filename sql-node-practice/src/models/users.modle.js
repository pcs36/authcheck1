import { json } from 'express';
import dbConnection from '../../dbConnection/dbConfig.js';


// const formattedDate = moment().format('YYYY-MM-DD HH:mm:ss');

var UserSchema = function (user) {
    this.id = user.id
    this.first_name = user.first_name
    this.middle_name = user.middle_name
    this.last_name = user.last_name
    this.contact_no = user.contact_no
    this.email_id = user.email_id
    this.status = user.status
    this.is_deleted = user.is_deleted
    this.salary = user.salary
    this.image_path = user.image_path
    this.created_at = new Date();
    this.updated_at = new Date();
}

var BankDetailsSchma = function (bank) {
    this.id = bank.id
    this.user_id = bank.user_id
    this.bank_ac_number = bank.bank_ac_number
    this.create_at = new Date();
}

//get data from only single database
/* UserSchema.getAllUsers = (result) => {
    dbConnection.query("SELECT * FROM users WHERE is_deleted=1", (error, responseData) => {
        if (error) {
            console.log("Check your query")
            result(null, error)
        } else {
            result(null, responseData)
        }
    })
} */

//get data from only multiple database
UserSchema.getAllUsers = (result) => {
    dbConnection.query("SELECT u.id, u.first_name, u.middle_name, u.last_name, u.contact_no, u.email_id, u.status, u.is_deleted, u.salary, u.image_path, u.created_at, u.updated_at, b.id AS bank_id, b.bank_ac_number, b.create_at AS bank_create_at FROM users u LEFT JOIN bank_details b ON u.id = b.user_id WHERE is_deleted=1", (error, responseData) => {
        if (error) {
            console.log("Check your query")
            result(null, error)
        } else {
            const users = responseData.map(row => {
                let imagePaths = [];
                if (row.image_path) {
                    try {
                        imagePaths = JSON.parse(row.image_path).map(path =>
                            path.replace(/\\/g, '/')
                        );
                    } catch (e) {
                        console.error("failed to parse image_path fro user Id:", row.id, e)
                    }
                }
                return {
                    id: row.id,
                    first_name: row.first_name,
                    middle_name: row.middle_name,
                    last_name: row.last_name,
                    contact_no: row.contact_no,
                    email_id: row.email_id,
                    status: row.status,
                    is_deleted: row.is_deleted,
                    salary: row.salary,
                    image_path: imagePaths,
                    created_at: row.created_at,
                    updated_at: row.updated_at,
                    bank_details: row.bank_id ? {
                        bank_id: row.bank_id,
                        bank_ac_number: row.bank_ac_number,
                        bank_create_at: row.bank_create_at
                    } : null
                }
            })
            result(null, users);
        }
    })
}



UserSchema.getUsersById = (id, result) => {
    dbConnection.query(`SELECT * FROM users WHERE id=${id}`, (error, responseData) => {
        if (error) {
            console.log("Check your query")
            result(null, error)
        } else {
            result(null, responseData)
        }
    })
}


UserSchema.deleteUserById = (id, result) => {
    // if permanent Delete
    // dbConnection.query(`DELETE FROM users WHERE id=${id}`, (error, responseData) => {
    // vertuallu deleted
    dbConnection.query('UPDATE users SET is_deleted=?, updated_at=? WHERE id=?', [0, new Date(), id,], (error, responseData) => {
        if (error) {
            result(null, error)
        } else {
            result(null, responseData)
        }
    })
}

UserSchema.updateUsersById = (id, userUpdateData, result) => {
    dbConnection.query(`UPDATE users SET first_name=?, middle_name=?, last_name=?, contact_no=?, email_id=?, salary=? WHERE id =?`, [userUpdateData.first_name, userUpdateData.middle_name, userUpdateData.last_name, userUpdateData.contact_no, userUpdateData.email_id, userUpdateData.salary, id], (error, responseData) => {
        if (error) {
            result(null, error)
        } else {
            result(null, responseData)
        }
    })
}


UserSchema.createuser = (newUserData, result) => {
    dbConnection.query('INSERT INTO users SET ?', newUserData, (error, responseData) => {
        if (error) {
            result(null, error)
        } else {
            result(null, responseData)
        }
    })
}



UserSchema.getUserForLogin = (email, password, result) => {
    dbConnection.query('SELECT * FROM users WHERE email_id=? ', email, (error, responseData) => {
        if (error) {
            result(null, error)
        } else {
            result(null, responseData)
        }
    })
}


export default UserSchema;

/* 
{
  "first_name":"qqq",
  "middle_name":"www",
  "last_name":"eee",
  "contact_no":1111111111,
  "email_id":"fdsa@g.com",
  "status":1,
  "is_deleted":1,
  "salary":1111,
  "image_path":null,
  "created_at":"2025-09-06T02:07:23.653Z",
  "updated_at": "2025-09-06T02:07:23.653Z"
}

multipart/form-data

body: [Object: null prototype] {
    data: '{\n' +
      '  "first_name":"qqq",\n' +
      '  "middle_name":"www",\n' +
      '  "last_name":"eee",\n' +
      '  "contact_no":1111111111,\n' +
      '  "email_id":"fdsa@g.com",\n' +
      '  "status":1,\n' +
      '  "is_deleted":1,\n' +
      '  "salary":1111,\n' +
      '  "image_path":null,\n' +
      '  "created_at":"2025-09-06T02:07:23.653Z",\n' +
      '  "updated_at": "2025-09-06T02:07:23.653Z"\n' +
      '}'
  },
  route: Route {
    path: '/adduser',
    stack: [ [Layer], [Layer] ],
    methods: [Object: null prototype] { post: true }
  },
  _eventsCount: 2,
  file: {
    fieldname: 'image',
    originalname: 'company.png',
    encoding: '7bit',
    mimetype: 'image/png',
    destination: 'fileUload',
    filename: '1757256510173--company.png',
    path: 'fileUload\\1757256510173--company.png',
    size: 120757
  },
*/
