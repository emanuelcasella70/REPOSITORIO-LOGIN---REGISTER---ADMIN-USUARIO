import { fileURLToPath } from 'url';
import path, { dirname } from 'path';
// import { error } from 'console';
import bcrypt from 'bcryptjs';
// import console from 'console';
import jsonwebtoken from "jsonwebtoken"
import dotenv  from 'dotenv';

dotenv.config();

const here = fileURLToPath(import.meta.url);
const __dirname = dirname(here);

export const usuarios = [
    { user: "ema", password: "$2b$05$7gpU0MyridHMYqYYNl5FvOCw3YSTUR.6177yL8uK3v63ptCuUxftq"},
    { user: "isa", password: "4321"},
    { user: "zaca", password: "54321"}
]

export const pegeRegister = (req, res) => {
    res.sendFile(path.join(__dirname, "..", "..", "public", "peges", "register.html"));
}

export const apiLogin = async (req,res)=>{
console.log(req.body)

const user = req.body.user;
const password = req.body.password

if(!user || !password){
   return res.status(400).send({status:"error", message:"algo anda mal"})
}
const filtUsuarios = usuarios.find(u=> u.user === user)
if(!filtUsuarios){
    return res.status(400).send({status:"error",message:"error durante la ejecucion"})
}
const loginCorrecto = await bcrypt.compare(password, filtUsuarios.password)
// console.log(loginCorrecto)

const token = jsonwebtoken.sign( 
{user: filtUsuarios.user},
process.env.JWT_CLV,
{expiresIn:process.env.JWT_EXP} 
)

const cookieOption ={
    expires: new Date(Date.now() + process.env.JWT_COOKIE_EXPIRES  *24 *60 *60 *1000),
    path:"/"
}
res.cookie("jwt",token,cookieOption)
res.send({status:"ok",message:"Inicio de sesion exitoso",redirect:"/api/admin"})

}

export const apiRegister = async (req, res)=>{
const user = req.body.user;
const nameUser = req.body.nameUser;
const password = req.body.password;


 if (!user || !nameUser || !password){
  return res.status(400).send({status:"error",message:"los campos estan incompletos"})
 }
 const usuariosArevisar = usuarios.find(u => u.user === user)

 if(usuariosArevisar){
  return res.status(400).send({status:"error",message:"el usuario ya existe"})
 }

 const salt = await bcrypt.genSalt(5)
 const hashPassword = await bcrypt.hash(password,salt)
 const nuevosUsuarios = {user, nameUser, password: hashPassword}
 
// console.log(nuevosUsuarios)
usuarios.push(nuevosUsuarios)
console.log(usuarios)
return res.status(201).send({status:"ok", message:`usuario ${nuevosUsuarios.user} agregado`, redirect:"/"}) 
}

export const apiAdmin = (req, res)=>{
//  console.log(req.body);
    res.sendFile(path.join(__dirname, "..", "..", "public", "peges", "admin.html"));


}