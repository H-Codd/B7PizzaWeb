import { Decimal } from "@prisma/client/runtime/index-browser";
import { prisma } from "../prisma.config.js";


async function main() {
    const pizzas = [
        {
            id: 1,
            name: 'Calabresa com Cebola',
            price: new Decimal(42.90),
            image: 'calabresa.jpg',
            ingredients: 'Calabresa, cebola, mussarela, molho de tomate'
        },
        {
            id: 2,
            name: 'Margherita',
            price: new Decimal(39.90),
            image: 'margherita.jpg',
            ingredients: 'Mussarela, tomate, manjericão, molho de tomate'
        },
        {
            id: 3,
            name: 'Quatro Queijos',
            price: new Decimal(47.50),
            image: 'quatro-queijos.jpg',
            ingredients: 'Mussarela, parmesão, gorgonzola, provolone, molho de tomate'
        },
        {
            id: 4,
            name: 'Pepperoni',
            price: new Decimal(44.90),
            image: 'pepperoni.jpg',
            ingredients: 'Pepperoni, mussarela, molho de tomate'
        },
        {
            id: 5,
            name: 'Portuguesa',
            price: new Decimal(45.00),
            image: 'portuguesa.jpg',
            ingredients: 'Presunto, ovo, cebola, azeitona, mussarela, molho de tomate'
        },
        {
            id: 6,
            name: 'Vegetariana',
            price: new Decimal(41.50),
            image: 'vegetariana.jpg',
            ingredients: 'Pimentão, cebola, tomate, champignon, milho, mussarela, molho de tomate'
        }
    ];

    for (let pizza of pizzas) {
        await prisma.product.upsert({
            where: { id: pizza.id },
            update: {},
            create: {
                name: pizza.name,
                price: pizza.price,
                image: pizza.image,
                ingredients: pizza.ingredients
            }
        });
    }
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
