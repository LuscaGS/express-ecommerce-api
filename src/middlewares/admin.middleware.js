function adminMiddleware(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access restricted to administrators' });
  }
  next();
}

module.exports = adminMiddleware;