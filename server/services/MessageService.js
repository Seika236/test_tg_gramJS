import SessionService from "./SessionService.js";
import {Api, TelegramClient} from "telegram";
import {StringSession} from "telegram/sessions/index.js";

class MessageService {
  static async sendMessage(key, message, phone) {
    const sessionString = await SessionService.getSession(key)

    if (!sessionString) {
      throw  new Error("Кука не найдена");
    }

    const stringSession = new StringSession(sessionString);
    const client = new TelegramClient(stringSession, +process.env.API_ID, process.env.API_HASH, {
      connectionRetries: 5
    })

    await client.connect();

    const contactResult = await client.invoke(
      new Api.contacts.ImportContacts({
        contacts: [
          new Api.InputPhoneContact({
            clientId: BigInt(Math.floor(Math.random() * 1000000000)),
            phone: phone,
            firstName: "Contact",
            lastName: "",
          }),
        ],
      })
    );

    if (contactResult.users.length === 0) {
      return {success: false, sentTo: phone};
    }

    const userEntity = contactResult.users[0];

    await client.sendMessage(userEntity, { message: message });

    return {success: true, sentTo: phone}
  }
}

export default MessageService