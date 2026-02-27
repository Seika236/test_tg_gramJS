import AuthService from "../services/AuthService.js";
import SessionService from "../services/SessionService.js";


class AuthController {
  static async  sendMessage (req, res) {
    try {
      const {phone} = req.body;
      const isValid = isValidPhone(telephone)

      if (!isValid) {
        res.json({success: false, message: "невалидный формат номера телефона"})
      }
      await AuthService.sendMessage(phone)
      res.json(true)
    } catch (e) {
      console.log(e)
    }
  }

  static  async  createSession (req, res) {
    try {
      const {telephone, code} = req.body

      const isValid = isValidPhone(telephone)
      if (!isValid) {
       res.json({success: false, message: "невалидный формат номера телефона"})
      }
      const key = await AuthService.createSession(telephone, code)
      res.cookie("session_id", key, {
        maxAge: 900000,
        httpOnly: true,
        secure: false,
      })
      res.json(true)
    } catch (e) {
      console.log(e)
    }
  }

  static  async checkAuth(req, res) {
    const key = req.cookies?.session_id;

    if (!key) {
      return res.status(401).send('Кука не найдена, войдите в систему');
    }

    try {
      const result = await SessionService.getSession(key)
      if (result) {
        res.json({authorized: true})
      } else {
        res.json(401).json({authorized: false});
      }
    } catch (e) {
      console.error(e)
    }
  }
}

export default AuthController;