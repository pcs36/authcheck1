import express from 'express';

import userRouter from "./src/routes/users.route.js"
import prismausers from './src/routes/prismauser.routes.js'
import cors from 'cors'
import jwt from 'jsonwebtoken'

//for image show in react app
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const secretKeyValue = 'secretKeyValue'
const app = express();

const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cors())

// Serve static files from 'fileUload'
app.use('/fileUload', express.static(path.join(__dirname, 'fileUload')));

app.get('/', (request, response) => {
    response.send("<h1>We are in root </h1>")
});

app.post('/login', (request, response) => {
    const sampleUser={
        id:1,
        name:"Pratap",
        email:'prat@test.com'
    }
    jwt.sign({sampleUser}, secretKeyValue, {expiresIn: '10300s'}, (error, token) =>{
        response.json({
            token
        })
    })
})

app.post("/profile", verifyToken, (request, response) => {
    jwt.verify(request.token, secretKeyValue, (error, authData) => {
        console.log("token------11--", request)
        if(error){
            response.send({result : "invalid token ....", error})
        }else{
            response.json({
                message: "profile accessd",
                authData
            })
        }
    })
})

function verifyToken (request, response, next){
    const bearerHeader = request.headers['authorization'];
    if(typeof bearerHeader !== 'undefined'){
        const bearer = bearerHeader.split(" ");
        const token = bearer[1];
        request.token = token;
        next();
    }else{
        response.send({
            result:"Token is not valid"
        })
    }
}

app.use(process.env.API_URL + process.env.API_VERSION + 'users', userRouter);
app.use(process.env.API_URL + process.env.API_VERSION + 'prismausers', prismausers);

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`)
})