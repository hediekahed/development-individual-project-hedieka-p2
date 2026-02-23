const { User } = require("../models");
const { comparePassword } = require("../helpers/bcrypt");
const { signToken } = require("../helpers/jwt");
const { OAuth2Client } = require("google-auth-library");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

class UserController {

  static async register(req, res, next) {
    try {
      const { username, email, password } = req.body;

      const user = await User.create({
        username,
        email,
        password
      });

      res.status(201).json({
        message: "Register success",
        id: user.id,
        email: user.email
      });

    } catch (err) {
      next(err);
    }
  }

  static async login(req, res, next) {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(401).json({ message: "Invalid email/password" });
    }

    const validPassword = comparePassword(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ message: "Invalid email/password" });
    }

    const access_token = signToken({
      id: user.id,
      email: user.email
    });

    res.json({ access_token });

  } catch (err) {
    next(err);
  }
}

  static async googleLogin(req, res, next) {
    try {
      const { token } = req.body;

      const ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID
      });

      const payload = ticket.getPayload();

      let user = await User.findOne({ where: { email: payload.email } });

      if (!user) {
        user = await User.create({
          username: payload.name,
          email: payload.email,
          password: "google_login",
          googleId: payload.sub
        });
      }

      const access_token = signToken({
  id: user.id,
  email: user.email
});

      res.json({ access_token: jwtToken });

    } catch (err) {
      next(err);
    }
  }

}

module.exports = UserController;
