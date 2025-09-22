import prisma from "../DB/db.config.js";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    return res.status(200).json(users);
  } catch (e) {
    console.log(e);
  }
};

const userExists = async (email) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    return !!user;
  } catch (e) {
    console.log(e);
  }
};

const validEmailFormate = /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$/;

const signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log(name);
    const hashed = await bcrypt.hash(password, 15);

    if (!name || !email || !password) {
      return res.json({
        status: 400,
        msg: "All fields are required",
      });
    }
    if (await userExists(email)) {
      return res.json({
        status: 400,
        message: "Email is already registered",
      });
    }
    if (!validEmailFormate.test(email)) {
      return res.json({
        status: 400,
        msg: "Invalid Email formate",
      });
    }
    if (password.length < 6) {
      return res.json({
        status: 400,
        msg: "Password must have 6 characters",
      });
    }

    const newUser = await prisma.user.create({
      data: {
        user_name: name,
        email: email,
        password: hashed,
      },
    });

    return res.json({
      status: 200,
      data: newUser,
      message: "Registration Successfull",
    });
  } catch (e) {
    console.log(e);
    return res.json({
      status: 500,
      message: "Error in Registering user",
    });
  }
};
/*--------------------Sign In--------------------*/
const signIn = async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });
  try {
    if (!email & !password) {
      return res.json({
        status: 400,
        msg: "Enter your credentials",
      });
    }
    if (!user) {
      return res.json({
        status: 404,
        msg: "Email not found",
      });
    }
    //VERIFY PASSWORD
    const passwordValid = await bcrypt.compare(password, user.password);

    if (!passwordValid) {
      return res.json({
        status: 404,
        msg: "Password does not mathch with email",
      });
    }

    //AUTHENTICATE USER WITH JWT
    const token = jwt.sign(
      { id: user.id, name: user.user_name, email: user.email },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );
    return res
      .cookie("token", token, { maxAge: 60 * 60 * 1000, httpOnly: true })
      .json({
        status: 200,
        msg: "Signing in successfully",
        id: user.id,
        userName: user.user_name,
        email: user.email,
        // accessToken: token,
      });
  } catch (error) {
    console.log(error);
    return res.json({
      status: 500,
      msg: "Signing In error",
    });
  }
};

const signInCookie = () => {};

export default { signUp, getUsers, signIn };
