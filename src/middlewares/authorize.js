export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.roles) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const userRoleCodes = req.user.roles.map((r) => r.code);

    const hasPermission = allowedRoles.some((role) =>
      userRoleCodes.includes(role)
    );

    if (!hasPermission) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to perform this action",
      });
    }

    next();
  };
};