import { User, UserRole } from "db"
import { SimpleRolesIsAuthorized } from "@blitzjs/auth"

declare module "@blitzjs/auth" {
  export interface Session {
    isAuthorized: SimpleRolesIsAuthorized<UserRole>
    PublicData: {
      userId: User["id"]
      role: UserRole
    }
  }
}
