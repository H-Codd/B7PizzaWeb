import { createUserToken, validateAuth } from "@/services/auth"
import { error } from "console"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()
    if (!email || !password) {
      return NextResponse.json({ error: "Campos incompletos" }, { status: 400 })
    }

    const user = await validateAuth(email, password)
    if (!user) {
      return NextResponse.json({ error: "Acesso Negado" }, { status: 401 })
    }

    const token = await createUserToken(user.id)

    return NextResponse.json({ success: true, user, token }, { status: 200 })
  } catch (err) {
    console.error("Erro no signin:", err)
    return NextResponse.json({ error: "Erro interno no servidor" }, { status: 500 })
  }
}
