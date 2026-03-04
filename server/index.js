import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { verifyUser } from "./middleware/auth.js";
import { loadContext } from "./middleware/loadContext.js";
import { checkSeatLimit } from "./middleware/checkSeatLimit.js";
import { checkSubscription } from "./middleware/checkSubscription.js";
import { requirePlan } from "./middleware/checkPlan.js";

import { supabaseAdmin } from "./config/supabase.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

/*
----------------------------------
HEALTH CHECK
----------------------------------
*/

app.get("/", (req, res) => {
  res.json({
    service: "LexFlow API",
    status: "running"
  });
});

/*
----------------------------------
PROTECTED TEST ROUTE
----------------------------------
*/

app.get(
  "/protected",
  verifyUser,
  loadContext,
  async (req, res) => {
    try {
      res.json({
        message: "Full SaaS context loaded",
        user: req.context.user.email,
        role: req.context.user.role,
        organization: req.context.organization.name,
        plan: req.context.subscription.plan_id,
        trialEnds: req.context.subscription.trial_ends_at
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Protected route failed" });
    }
  }
);

/*
----------------------------------
INVITE USER (SEAT ENFORCEMENT)
----------------------------------
*/

app.post(
  "/invite-user",
  verifyUser,
  loadContext,
  checkSeatLimit,
  async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({
          error: "Email required"
        });
      }

      if (!["owner", "admin"].includes(req.context.user.role)) {
        return res.status(403).json({
          error: "Only owner/admin can invite users"
        });
      }

      const { data, error } =
        await supabaseAdmin.auth.admin.createUser({
          email,
          email_confirm: true
        });

      if (error) {
        return res.status(400).json({
          error: error.message
        });
      }

      const { error: insertError } = await supabaseAdmin
        .from("users")
        .insert({
          auth_id: data.user.id,
          organization_id: req.context.organization.id,
          email,
          role: "member",
          status: "active"
        });

      if (insertError) {
        return res.status(500).json({
          error: insertError.message
        });
      }

      res.json({
        message: "User invited successfully"
      });
    } catch (err) {
      console.error(err);

      res.status(500).json({
        error: "Invite user failed"
      });
    }
  }
);

/*
----------------------------------
LEXFLOW MODULE: ACTIVE REPOSITORY
Starter+
----------------------------------
*/

app.get(
  "/repository/contracts",
  verifyUser,
  loadContext,
  checkSubscription,
  requirePlan(["starter", "growth", "scale"]),
  async (req, res) => {
    res.json({
      module: "Active Repository",
      message: "Contracts retrieved successfully"
    });
  }
);

/*
----------------------------------
LEXFLOW MODULE: NEGOTIATOR
Growth+
----------------------------------
*/

app.get(
  "/negotiator/clauses",
  verifyUser,
  loadContext,
  checkSubscription,
  requirePlan(["growth", "scale"]),
  async (req, res) => {
    res.json({
      module: "Negotiator",
      message: "Clause negotiation enabled"
    });
  }
);

/*
----------------------------------
LEXFLOW MODULE: INTELLIGENCE HUB
Scale only
----------------------------------
*/

app.get(
  "/intelligence/analytics",
  verifyUser,
  loadContext,
  checkSubscription,
  requirePlan(["scale"]),
  async (req, res) => {
    res.json({
      module: "Intelligence Hub",
      message: "Enterprise analytics loaded"
    });
  }
);

/*
----------------------------------
SERVER START
----------------------------------
*/

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 LexFlow API running on port ${PORT}`);
});