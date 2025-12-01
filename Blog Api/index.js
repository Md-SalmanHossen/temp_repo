import express from "express";
import dotenv from 'dotenv';
import cors from 'cors';

import route_handler from "./src/middleware/route_handler.middleware.js";
import router from "./src/routes/blog.route.js";
import dbConnection from "./src/config/database.config.js";

dotenv.config();
const app = express();
app.use(cors()); 

app.use(express.json());
app.use(express.urlencoded({extended:true}));

dbConnection();

app.use('/blog/api', router);

app.use(route_handler);

const PORT = process.env.PORT || 2000;

app.listen(PORT, () => {
   console.log(`Server running on port ${PORT}`);
});