import { withBlitzAuth } from "@/app/blitz-server"
import { rpcAppHandler } from "@blitzjs/rpc"

export const { GET, HEAD, POST } = withBlitzAuth(rpcAppHandler())
