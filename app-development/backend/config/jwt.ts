import jwt from "jsonwebtoken"

export const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"
export const JWT_EXPIRES_IN = "7d"

export const generateToken = (payload: any) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET)
}
