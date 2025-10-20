const jwt = require('jsonwebtoken');
const db = require('../services/db');
async function validateToken(req, res, next) {
	let response = {};
	let status = 410;
	let message = "Your session is expired.";
	if (req.headers.authorization) {
		const authHeader = req.headers.authorization;
		const token = authHeader.split(" ")[1];
		try {
			jwt.verify(token, process.env.JWT_ACCESS_TOKEN, async (err, decoded) => {
				if (err) {
					response = { status: status, msg: message };
					return res.json(response);
				} else {
					await db.query("select * from `memberlogin` where `id` = ? and status = 1 and is_deleted = 0", [decoded.id])
					.then((result) => {
					if (result.length > 0){
						req.userData = decoded;
						next();
						}
						else {
							response = { status: status, msg: "Your account not active" };
							return res.json(response);
						}
					}).catch((err) => {
						response = { status: status, msg: "User account not active" };
						return res.json(response);
					});
				}
			});
			
		} catch (err) {
			// console.log("Invalid token or error occurred:", err);
			response = { status: status, msg: message };
			return res.json(response);
		}
	}
	else {
		response = { status: status, msg: message };
		res.json(response);
	}
}

module.exports = {
	validateToken
}