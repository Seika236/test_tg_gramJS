import {type ChangeEvent, type FormEvent, useState} from "react";
import AuthService from "../service/AuthService.tsx";

type Props = {
  setIsAuthHandler: () => void
}

export function MyForm({setIsAuthHandler}: Props) {
  const [telephone, setTelephone] = useState<string>("")
  const [code, setCode] = useState<string>("")
  const [isVerifyCode, setIsVerifyCode] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isVerifyCode) {
      setLoading(true)
      try {
       await AuthService.verification(+code, telephone)
        setIsAuthHandler()
      } finally {
        setLoading(false)
      }

    } else {
      AuthService.authorize(telephone)
      setIsVerifyCode(true)
    }
  };

  const handleCodeChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCode(event.target.value);
  };


  const handleTelephoneChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTelephone(event.target.value);
  };


  return (
    loading ? <div>Loading...</div> : <form onSubmit={handleSubmit} style={{display: "grid", rowGap: "10px" }}>
        {
          isVerifyCode ? <input value={code} onChange={handleCodeChange} style={{height: "30px"}} type="tel" placeholder={"Введите код telegram"} />
            : <input value={telephone} onChange={handleTelephoneChange} style={{height: "30px"}} type="tel" placeholder={"Введите номер телефона"} />}
        <button>{isVerifyCode ? "Отправить" : "Авторизироваться"}</button>
      </form>

  );
};
