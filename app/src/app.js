import express from "express"
import path from "path"
import routers from "./routers.register.admin.js";
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import cookieParser from "cookie-parser";


const here = fileURLToPath(import.meta.url);
const __dirname = dirname(here);


const app = express()

app.listen(200)
app.use(express.json())
app.use(cookieParser())
app.use(routers)
app.use(express.static(path.join(__dirname, "..", "public"))); 
