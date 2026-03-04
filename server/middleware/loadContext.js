import { supabaseAdmin } from "../config/supabase.js";

export const loadContext = async (req, res, next) => {
  try {
    const authUser = req.user; // from verifyUser middleware

    // Load internal user
    const { data: user, error: userError } = await supabaseAdmin
      .from("users")
      .select("*")
      .eq("auth_id", authUser.id)
      .single();

    if (userError || !user) {
      return res.status(403).json({ error: "User not provisioned" });
    }

    // Load organization
    const { data: organization } = await supabaseAdmin
      .from("organizations")
      .select("*")
      .eq("id", user.organization_id)
      .single();

    // Load subscription
    const { data: subscription } = await supabaseAdmin
      .from("subscriptions")
      .select("*")
      .eq("organization_id", user.organization_id)
      .single();

    req.context = {
      user,
      organization,
      subscription
    };

    next();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Context load failed" });
  }
};