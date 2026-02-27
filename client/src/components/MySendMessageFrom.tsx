import {type ChangeEvent, type FormEvent, useState} from "react";
import {SendMessageService} from "../service/SendMessageService.tsx";

export function MySendMessageFrom() {
  const [telephone, setTelephone] = useState('');
  const [message, setMessage] = useState('');

  const handleTelephoneChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTelephone(event.target.value);
  };

  const handleMessageChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(event.target.value);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();



    SendMessageService.sendMessage(telephone, message)
  };

  return (
    <form style={{display: "grid", rowGap: "10px"}} onSubmit={handleSubmit}>
      <input
        style={{height: "30px"}}
        type="tel"
        placeholder={"Введите номер телефона"}
        value={telephone}
        onChange={handleTelephoneChange}
      />
      <textarea
        style={{height: "100px"}}
        placeholder={"Введите текст сообщения"}
        value={message}
        onChange={handleMessageChange}
      />
      <button type="submit">Отправить</button>
    </form>
  );
};