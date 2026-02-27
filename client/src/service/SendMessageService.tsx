import {$api} from "../http";

export class SendMessageService {


  static sendMessage(phone: string, message: string) {
    $api.post("/messages/send", {phone, message}, {withCredentials: true})
  }

}

export default  SendMessageService