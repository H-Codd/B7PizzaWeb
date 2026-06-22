
import { Prisma } from "@/generated/prisma/client";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/*export const decimalToMoney = (price: string | number | Prisma.Decimal) => {
  let num: number = parseFloat(price.toString())
  Isso é uma gambiarra por causa do db.money, correto seria db.Decimal(10,2) 
  que funciona no SQL, mas pode ocorrer erros. 
  num = num / 10;
  return num.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};
*/
export const decimalToMoney = (price: string | number | Prisma.Decimal) => {
  return parseFloat(price.toString()).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export const checkFieldError = (fieldName:string, errors:any) => {
  if(errors === null) return false
  if(!errors[fieldName]) return false
  return errors[fieldName] [0]
}

