import { db } from "database";








export async function getAllStocksUseCase(){

  const stocks = await db("stocks").select("*");
  return stocks;

}