export const checkSubscription = (req, res, next) => {
  const { subscription } = req.context;

  if (!subscription) {
    return res.status(403).json({
      error: "No subscription found"
    });
  }

  /*
  ----------------------------------
  TRIAL EXPIRY
  ----------------------------------
  */

  if (
    subscription.status === "trial" &&
    new Date(subscription.trial_ends_at) < new Date()
  ) {
    return res.status(403).json({
      error: "Trial expired. Upgrade required."
    });
  }

  /*
  ----------------------------------
  SUSPENDED SUBSCRIPTION
  ----------------------------------
  */

  if (subscription.status === "past_due") {
    return res.status(403).json({
      error: "Subscription payment overdue"
    });
  }

  next();
};