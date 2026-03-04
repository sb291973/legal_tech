import { supabaseAdmin } from "../config/supabase.js";

export const checkSeatLimit = async (req, res, next) => {
  try {
    const { organization, subscription } = req.context;

    // Count active users
    const { count, error } = await supabaseAdmin
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("organization_id", organization.id)
      .eq("status", "active");

    if (error) {
      return res.status(500).json({ error: "Seat check failed" });
    }

    if (count >= subscription.seat_limit) {
      return res.status(403).json({
        error: "Seat limit reached. Upgrade required."
      });
    }

    next();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Seat enforcement failed" });
  }
};