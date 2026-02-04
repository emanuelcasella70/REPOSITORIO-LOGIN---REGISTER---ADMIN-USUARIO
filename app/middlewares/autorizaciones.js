import jsonwebtoken from "jsonwebtoken"
import dotenv from"dotenv"
import { usuarios } from "../src/controllers/index.controllers.js";


dotenv.config();

// console.log(usuarios)

export const admin = (req,res,next)=>{
const log = serch(req)
console.log(log)
if(log) return next()
return res.redirect("/")
};

export const all = (req,res,next)=>{
const log = serch(req)
if(!log) return next()
return res.redirect("/api/admin")    
};

function serch(req) {
    try {
        const token = req.cookies.jwt; 
        if (!token) {
            console.log("No se encontró la cookie jwt");
            return false;
        }
        const cokCodi = jsonwebtoken.verify(token, process.env.JWT_CLV);
        const filtUsuarios = usuarios.find(u => u.user === cokCodi.user);
        return !!filtUsuarios;
    } catch (error) {
        console.error("Error en la verificación:", error.message);
        return false;
    }
}

