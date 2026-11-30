export function checkTier(requiredTier) {
  return (req, res, next) => {
    const user = req.user;
    
    if (!user.subscription || user.subscription.planId !== requiredTier) {
      return res.status(403).json({
        error: 'Tier requirement not met',
        requiredTier,
        currentTier: user.subscription?.planId
      });
    }
    
    next();
  };
}