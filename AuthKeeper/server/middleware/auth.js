import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (token) {
      return res.status(403).json({
        success: false,
        msg: "You are not authorized",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { id, name, email } = decoded;
    req.userData = { id, name, email };
    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      msg: "You are not authorized",
    });
  }
  console.log("Auth Error: ", error);
};
