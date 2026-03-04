export const requirePlan = (allowedPlans) => {
  return (req, res, next) => {
    const plan = req.context.subscription.plan_id;

    if (!allowedPlans.includes(plan)) {
      return res.status(403).json({
        error: "Upgrade required to access this feature"
      });
    }

    next();
  };
};