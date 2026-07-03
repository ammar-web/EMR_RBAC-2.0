module.exports = (permission) => {
  return (req, res, next) => {
    try {
      const admin = req.admin;

      if (!admin || !admin.permissions) {
        return res.status(403).json({
          success: false,
          message: "No permissions found",
        });
      }

      if (!admin.permissions[permission]) {
        return res.status(403).json({
          success: false,
          message: "Access Denied",
        });
      }

      next();
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Permission check failed",
      });
    }
  };
};