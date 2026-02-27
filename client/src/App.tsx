import {useEffect, useState} from 'react'
import './App.css'
import {MyForm} from "./components/MyForm.tsx";
import {CheckAuth} from "./hooks/CheckAuth.tsx";
import {MySendMessageFrom} from "./components/MySendMessageFrom.tsx";

function App() {
  const [isAuth, setIsAuth] = useState<boolean>(false)
  const {isLoading, isAuthenticated} = CheckAuth()

  useEffect(() => {
    if (isAuthenticated) {
      setIsAuth(true)
    }
  }, [isAuthenticated]);

  const setIsAuthHandler = () => {
    setIsAuth(true)
  }

  return (
    <>
      {isLoading ? <div>Loading...</div> : <div style={{ display: 'flex', flexDirection: 'column', justifyContent: "center", width: "400px" }}>
        {isAuth ? <div>
          <h2>Вы авторизированы!</h2>
          <MySendMessageFrom />

        </div> : <MyForm setIsAuthHandler={setIsAuthHandler} />}
      </div>}

    </>
  )
}

export default App
