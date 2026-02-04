import { Router } from "express";
import {pegeRegister, apiRegister, apiAdmin, apiLogin} from "./controllers/index.controllers.js"
import { admin, all} from "../middlewares/autorizaciones.js"; 
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const routers = Router();


routers.get("/",all, (req, res) => {res.sendFile(path.join(__dirname, "..", "public", "index.html"));});
routers.get("/register",all, pegeRegister)
routers.get("/api/admin",admin, apiAdmin)
routers.post("/api/register", apiRegister)
routers.post("/api/login", apiLogin)


export default routers

