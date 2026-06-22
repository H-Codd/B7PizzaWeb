import { getAllProducts } from "@/services/product";
import { NextResponse } from "next/server";

export async function GET() {
    let pizzas = await getAllProducts();

    pizzas = pizzas.map (pizzas => ({
        ...pizzas,
        image: `${process.env.NEXT_PUBLIC_BASE_URL}/pizzas/${pizzas.image}`
    }))

    return NextResponse.json({pizzas})
}