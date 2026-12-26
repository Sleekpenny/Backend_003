import express from "express";
import userRoutes from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import session from "express-session";
import authRoutes from "./routes/authRoutes.js";
import passport from "passport";
import "./strategies/local-strategy.js";
import connectDB from "./db/mongoose.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.use(cookieParser());
app.use(
  session({
    secret: "penny_enclosed",
    saveUninitialized: false,
    resave: false,
    cookie: { 
      maxAge: 360000,
    },
  }),
);
app.use(passport.initialize());
app.use(passport.session());

app.use("/users", userRoutes);
app.use("/auth", authRoutes);

const PORT = 3000;
app.listen(PORT, async () => {
  console.log(`Server running on local host ${PORT}`);  
  await connectDB();
});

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
});
