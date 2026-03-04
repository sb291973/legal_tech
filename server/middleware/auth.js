import { supabasePublic } from "../config/supabase.js";

export const verifyUser = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        error: "No token provided"
      });
    }

    const { data, error } = await supabasePublic.auth.getUser(token);

    if (error || !data.user) {
      return res.status(401).json({
        error: "Invalid token"
      });
    }

    // attach Supabase auth user to request
    req.user = data.user;

    next();
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      error: "Authentication failed"
    });
  }
};