import { db } from "database";








export async function getAllItemsUseCase(){

  const items = await db("items").select("*");
  return items;

}