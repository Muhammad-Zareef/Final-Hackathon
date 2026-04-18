

const auth = (req, res) => {
    res.json({ message: "Welcome Admin Dashboard", admin: req.user.user });
}

// for localhost
const logout = (req, res) => {
    res.clearCookie("token", { httpOnly: true, secure: false, sameSite: "lax" });
    res.json({ message: "Logged out successfully" });
}

// const logout = (req, res) => {
//     res.clearCookie("token", { httpOnly: true, secure: true, sameSite: "None" });
//     res.json({ message: "Logged out successfully" });
// }

module.exports = { auth, logout };