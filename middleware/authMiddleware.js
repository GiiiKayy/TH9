module.exports = (req, res, next) => {
    if (req.session && req.session.user) {
        return next();
    }
    res.status(401).json({ message: "Truy cập bị từ chối. Vui lòng đăng nhập!" });
};