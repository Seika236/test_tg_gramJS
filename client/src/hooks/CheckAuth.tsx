import {useEffect, useState} from "react";
import AuthService from "../service/AuthService.tsx";

export function CheckAuth() {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)

  useEffect(() => {
    checkAuth()
  }, []);

  const checkAuth = async () => {
    try {
      const data = await AuthService.checkAuth()
      if (data.data.authorized) {
        setIsAuthenticated(true)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }
  return {
    isLoading,
    isAuthenticated,
  }
};