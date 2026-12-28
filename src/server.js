import "dotenv/config";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import session from "express-session";
import express from "express";
import userRoutes from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import passport from "passport";
import "./strategies/local-strategy.js";
import connectDB from "./db/mongoose.js";
import MongoStore from "connect-mongo";
import mongoose from "mongoose";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(cookieParser());

await connectDB();

app.listen(PORT, async () => {    
  console.log(`Server running on local host ${PORT}`);  
});

app.use(
  session({
    secret: "penny_enclosed",
    saveUninitialized: true,
    resave: true,
    cookie: { 
      maxAge: 1000 * 60 * 60,
      httpOnly: true
    },
    store: MongoStore.create({
        client: mongoose.connection.getClient()
    }),
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/users", userRoutes);
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  req.session.visited = true;
  const sessionId = req.session.id;
  console.log("Session Id", sessionId);
  res.cookie("learning", "secret", {
    maxAge: 60000 * 60,
  });
  res.send("Hello World");
});

app.get("/products", (req, res) => {
  console.log(req.headers.cookie);
  res.send("This is product endpoint");
});

app.post("/api/auth", passport.authenticate("local"), (req, res) => {
  res.status(200).json({
    message: "success",
    data: req.user,
  });
});

app.get("/api/auth/status", (req, res) => {
  const user = req.user;
  if (user ? res.json({ data: user }) : res.status(401));
})