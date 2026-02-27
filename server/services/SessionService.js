import fs from "fs/promises"
import path from "path"
const FOLDER_PATH = ["sessions"]
class SessionService {

  async generateSession (key, session)   {
   try {
     await fs.appendFile(path.join(...FOLDER_PATH, "session.txt"), `${key}-${session}\n`)

   } catch (err) {
     console.error(err)
   }
  }

 async getSession(key) {
    try {
      const data = await fs.readFile(path.join(...FOLDER_PATH, "session.txt"), "utf8")
      const lines = data.split("\n")
      const sessionLine = lines.find((l) => l.startsWith(`${key}-`))
      if (sessionLine) {
        return sessionLine.split(`${key}-`)[1]
      }

      return null
    } catch (e) {
      console.error(e)
    }
  }
}

export default new SessionService();