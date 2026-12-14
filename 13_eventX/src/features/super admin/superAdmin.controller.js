import superAdminModel from "./superAdmin.model.js";
import httpError from "../../shared/middleware/HttpError.js";

const publicSuperAdmin = (superAdmin) => ({
  _id: superAdmin._id,
  name: superAdmin.name,
  email: superAdmin.email,
  createdAt: superAdmin.createdAt,
  updatedAt: superAdmin.updatedAt,
});

export const login = async (req, res, next) => {
  const { email, password } = req.body;

  if (typeof email !== "string" || typeof password !== "string") {
    return next(new httpError("email and password are required", 400));
  }

  try {
    const superAdmin = await superAdminModel.findByCredential(email, password);
    const token = await superAdmin.generateAuthToken();

    res.status(200).json({ superAdmin: publicSuperAdmin(superAdmin), token });
  } catch (error) {
    if (error.message === "unable to login") {
      return next(new httpError("invalid email or password", 401));
    }

    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    req.superAdmin.tokens = req.superAdmin.tokens.filter(
      ({ token }) => token !== req.token,
    );
    await req.superAdmin.save();

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    next(error);
  }
};

export const getProfile = (req, res) => {
  res.status(200).json({ superAdmin: publicSuperAdmin(req.superAdmin) });
};