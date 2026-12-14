import jwt from "jsonwebtoken";
import superAdminModel from "./superAdmin.model.js";
import httpError from "../../shared/middleware/HttpError.js";

const superAdminAuth = async (req, res, next) => {
  const authorization = req.header("Authorization");
  const match = authorization?.match(/^Bearer\s+(.+)$/i);

  if (!match) {
    return next(new httpError("a bearer token is required", 401));
  }

  const token = match[1];
  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return next(new httpError("authentication failed", 401));
  }

  try {
    const superAdmin = await superAdminModel.findOne({
      _id: decoded._id,
      "tokens.token": token,
    });

    if (!superAdmin) {
      return next(new httpError("unauthorized access", 401));
    }

    req.superAdmin = superAdmin;
    req.token = token;
    next();
  } catch (error) {
    next(error);
  }
};

export default superAdminAuth;
