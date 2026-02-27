import {Api, TelegramClient} from "telegram";
import SessionService from "./SessionService.js";
import {v4} from "uuid";
import {StringSession} from "telegram/sessions/index.js";

const clients = new Map();
const sessionString = new StringSession("")

class AuthService {
  static async  sendMessage(telephone) {
    const client = new TelegramClient(sessionString, +process.env.API_ID, process.env.API_HASH, {
      connectionRetries: 5
    })
    await client.connect()
    const SentMessage = await client.sendCode({apiHash: process.env.API_HASH, apiId: +process.env.API_ID}, telephone)
    clients.set(telephone, {client, hashCode: SentMessage.phoneCodeHash})
  }

  static async  createSession(telephone, code) {
    const {client, hashCode} = clients.get(telephone)
    await client.invoke(new Api.auth.SignIn({ phoneCodeHash: hashCode, phoneNumber: telephone, phoneCode: `${code}`
    }))
    const session = client.session.save()
    const key = v4()

    await SessionService.generateSession(key, session)
    return key
  }
}

export default  AuthService