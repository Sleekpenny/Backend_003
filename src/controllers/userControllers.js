import { mockUsers } from "../db/mockdata.js";
import { matchedData, validationResult } from "express-validator";
import { User } from "../schemas/user-schema.js";
import {hashPassword} from "../utils/helpers.js";

const getUsers = (req, res) => {
  res.status(200).json({
    status: "success; Got all users",
    data: mockUsers,
  });
}

const updateUser =  (req, res) => {
  const { params, body } = req;

  const parsedId = parseInt(params.id);
  if (isNaN(parsedId))
    return res.status(400).send({ message: "Id not identified in DB" });

  const findUserIndex = mockUsers.findIndex((user) => user.id === parsedId);
  console.log("findIndex", findUserIndex);

  if (findUserIndex === -1)
    return res.status(404).send({ message: "user not found" });
  const updatedUser = (mockUsers[findUserIndex] = { id: parsedId, ...body });
  res.status(200).json({
    status: "success",
    data: updatedUser,
  });
};

const getUser = (req, res) => {
  const { id } = req.params;

  const parsedId = parseInt(id);

  const fetchedUser = mockUsers.find((user) => user.id === parsedId);
  if (!fetchedUser) res.status(404);
  res.status(200).json({
    status: "success",
    data: fetchedUser,
  });
};

const filterUser = (req, res) => {
    const { key, value } = req.query;
    validationResult(req);

    if (!key && !value) return res.json({ message: "Value not passed" });
    const filteredUser = mockUsers.filter((user) => user[key].includes(value));

    res.json({
      message: "Filtered success",
      data: filteredUser,
    });
  }

  const createUser = async (req, res) => {
     const result = validationResult(req);  
     if (!result.isEmpty()) return res.status(439).json({msg:"failed",
        errors: result.array()
     })
     const validatedData = matchedData(req);
     validatedData.password = hashPassword(validatedData.password)
     try {
         const newUser = await new User(validatedData).save();      
        return res.status(201).json({msg:"success", data:newUser});
    } catch (e) {
          if (e.code === 11000) return res.status(409).json({ msg: "Username already exists" });
        return res.status(400).json({ msg: "Unable to create user" });
    }
  } 

export { getUsers, updateUser, getUser, filterUser, createUser}
