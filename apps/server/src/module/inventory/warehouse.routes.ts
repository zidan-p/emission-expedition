
import express, {Express, Request, Response} from "express";
import { getAllWarehousesUseCase } from "./get-all-warehouses.use-case";
import { getWarehousePointsRealtimeByClientRadiusUseCase } from "./get-warehouse-points-realtime-by-client-radius.use-case";
import { removeWarehouseUseCase } from "./remove-warehouse.use-case";
import { updateWarehouseUseCase } from "./update-warehouse.use-case";
import { addWarehouseUseCase } from "./add-warehouse.use-case";
import { getAllWarehousesWithItemUseCase } from "./get-all-warehouses-with-items.use-case";

export const warehouseExpressApp: Express = express();




warehouseExpressApp.get("/warehouses", async (req: Request, res: Response) => {
  try {
    const result = await getAllWarehousesUseCase();
    res.json(result);
  } catch (error) {
    console.error("Error fetching flood sensors:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

warehouseExpressApp.get("/warehouses/items", async (req: Request, res: Response) => {
  try {
    const result = await getAllWarehousesWithItemUseCase();
    res.json(result);
  } catch (error) {
    console.error("Error fetching flood sensors:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


warehouseExpressApp.get("/flood-sensor-realtime", async (req: Request, res: Response) => {
  try {
    const { latitude, longitude, radius } = req.query;
    const result = getWarehousePointsRealtimeByClientRadiusUseCase({
      clientLocation: {
        latitude: parseFloat(latitude as string),
        longitude: parseFloat(longitude as string),
      },
      radiusInMeters: parseFloat(radius as string),
    });
    res.json(result);
  } catch (error) {
    console.error("Error fetching realtime flood sensor data:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});



warehouseExpressApp.delete("/flood-sensor/:floodSensorId", async (req: Request, res: Response) => {
  try {
    const { floodSensorId } = req.params;
    await removeWarehouseUseCase({ floodSensorId: parseInt(floodSensorId) });
    res.status(204).send();
  } catch (error) {
    console.error("Error removing flood sensor:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

warehouseExpressApp.put("/flood-sensor/:floodSensorId", async (req: Request, res: Response) => {
  try {    
    const { floodSensorId } = req.params;
    const data  = req.body;
    const resutl = await updateWarehouseUseCase({ 
      floodSensorId: parseInt(floodSensorId), 
      ...data
    });
    res.json(resutl);
  } catch (error) {
    console.error("Error updating flood sensor:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }

});


warehouseExpressApp.post("/warehouses", async (req: Request, res: Response) => {
  try {    
    const data  = req.body;
    console.log(data);
    const result = await addWarehouseUseCase(data);
    res.json(result);
  } catch (error) {
    console.error("Error adding flood sensor:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});





