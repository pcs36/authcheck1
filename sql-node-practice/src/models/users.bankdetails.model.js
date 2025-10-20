import dbConnection from '../../dbConnection/dbConfig.js';

var BankDetailsSchma = function (bank){
    this.id	                = bank.id
    this.user_id	        = bank.user_id
    this.bank_ac_number	    = bank.bank_ac_number
    this.create_at	        = new Date();
}

BankDetailsSchma.createUserBankDeails = (UserBankDeails, result) => {
    dbConnection.query('INSERT INTO bank_details SET ?', UserBankDeails, (error, responseData) => {
        if (error) {
            result(null, error)
        } else {
            result(null, responseData)
        }
    })
}

export default BankDetailsSchma