import {$api} from "../http";

class AuthService {

  static async checkAuth() {
   return await $api.get("/auth/status", {withCredentials: true})
  }

  static async authorize(telephone: string) {
    await $api.post("/messages/post", {
      phone: telephone,
    })
  }

  static async verification(code: number, telephone: string) {
    return await $api.post("/verification", {code, telephone}, {withCredentials: true})
  }


}


export default AuthService