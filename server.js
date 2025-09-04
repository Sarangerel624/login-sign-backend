import express from "express";
import mongoose from "mongoose";
import { userModel } from "./schema/schema.js";

const port = 8000;
const app = express();

const connectToDb = async () => {
  await mongoose.connect(
    "mongodb+srv://Saraa:pass123@cluster0.iaixoxn.mongodb.net/"
  );
};

connectToDb();

app.use(express.json());

app.get("/", async (request, response) => {
  const users = await userModel.find();
  response.json(users);
});

app.post("/sign-up", async (request, response) => {
  const data = request.body;
  const email = data.email;

  const isExisting = await userModel.findOne({ email: email });
  if (isExisting) {
    response.status(400).json({ message: "user already exist" });
  } else {
    const createdUser = await userModel.create({
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      password: data.password,
      birthDate: data.birthDate,
      emergencyContact: {
        relation: data.relation,
        phoneNumber: data.phoneNumber,
      },
    });
    response.json({ createdUser });
  }
});
app.post("/login", async (request, response) => {
  const data = request.body;
  const email = data.email;
  const password = data.password;
  const firstName = data.firstName
  const isExisting = await userModel.findOne({ email: email });
  const isPasswordCorrect = await userModel.findOne({ password: password });
  const isfirstNamedCorrect = await userModel.findOne({ firstName: firstName });
  if (isExisting === null) {
    response.status(400).json({ message: "user is not found" });
  }
  if (!isPasswordCorrect || !isfirstNamedCorrect) {
    response.status(400).json({ message: "password or firstname is not correct" });
  }
  response.json("login successfully");
});

app.listen(port, () => {
  console.log("server is running on http://localhost:" + port);
});
