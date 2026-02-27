import MessageService from "../services/MessageService.js";

class MessageController {
  static async sendMessage(req, res) {
    const key = req.cookies?.session_id;
    const {message, phone} = req.body;
    const isValid = isValidPhone(telephone)
    if (!isValid) {
      res.json({success: false, message: "невалидный формат номера телефона"})
    }
    if (!key) {
      return res.status(401).send('Кука не найдена, войдите в систему');
    }

    try {
      const result = await MessageService.sendMessage(key,  message, phone);

      return res.status(200).json(result);
    } catch (e) {
      console.error(e)
    }
  }
}

export default MessageController