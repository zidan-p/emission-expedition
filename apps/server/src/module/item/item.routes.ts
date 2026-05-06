import express, {Express, Request, Response} from "express";
import { ExpeditionRequestInput, requestExpeditionItemUseCase } from "./request-expedition-item.use-case";






export const itemExpressApp: Express = express();


itemExpressApp.post("/items/expedition",async (req, res) => {
  try {
    const {  
      weight,
      dimension,
      originWarehouseId,
      destinationWarehouseId,
    } = req.body as ExpeditionRequestInput;
    const result = await requestExpeditionItemUseCase({
      weight,
      dimension,
      originWarehouseId,
      destinationWarehouseId
    })
    return res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
})