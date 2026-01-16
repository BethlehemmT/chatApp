//step 1 for coding: build a basic API

//const express = require('express'); //imports express, a popular Node.js library
//it helps you create a server/API easily
//its like a toolkit for handling requests like 'get data' or 'send data'

import express from "express";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";

dotenv.config();



const app = express();
//this line creates your app(server)using express
//app is now your api.server object
//you'll use it later to define routes like /users, /products, /login etc

const PORT = process.env.PORT;

//after creating .env file, you want to connect it to server
console.log(process.env.PORT);

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

app.listen(PORT, () => console.log("Server running on port: " + PORT ));
//this line starts the server. 300 is the port number.








