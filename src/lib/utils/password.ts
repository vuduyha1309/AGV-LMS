import { AUTH_CONFIG } from "@/lib/constants/auth.constants"
import bcrypt from "bcryptjs"

export const Password = {
  async hash(password: string): Promise<string> {
    return bcrypt.hash(password, AUTH_CONFIG.BCRYPT_SALT_ROUNDS)
  },

  async verify(hashedPassword: string, password: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword)
  },
}
