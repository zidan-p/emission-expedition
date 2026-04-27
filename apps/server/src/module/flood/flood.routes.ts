import { FloodApp } from ".";
import express, {Express, Request, Response} from "express";
import { getAllFloodSensorsUseCase } from "./get-all-flood-sensors.use-case";
import { getFloodSensorPointRealtimeByClientRadiusUseCase } from "./get-flood-sensor-point-realtime-by-client-radius.use-case";
import { removeFloodSensorUseCase } from "./remove-flood-sensor.use-case";
import { updateFloodSensorUseCase } from "./update-flood-sensor.use-case";
import { addFloodSensorUseCase } from "./add-flood-sensor.use-case";

export const floodExpressApp: Express = express();


const floodApp = new FloodApp();




floodExpressApp.get("/flood-sensors", async (req: Request, res: Response) => {
  try {
    const result = getAllFloodSensorsUseCase();
    res.json(result);
  } catch (error) {
    console.error("Error fetching flood sensors:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


floodExpressApp.get("/flood-sensor-realtime", async (req: Request, res: Response) => {
  try {
    const { latitude, longitude, radius } = req.query;
    const result = getFloodSensorPointRealtimeByClientRadiusUseCase({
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



floodExpressApp.delete("/flood-sensor/:floodSensorId", async (req: Request, res: Response) => {
  try {
    const { floodSensorId } = req.params;
    await removeFloodSensorUseCase({ floodSensorId: parseInt(floodSensorId) });
    res.status(204).send();
  } catch (error) {
    console.error("Error removing flood sensor:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

floodExpressApp.put("/flood-sensor/:floodSensorId", async (req: Request, res: Response) => {
  try {    
    const { floodSensorId } = req.params;
    const data  = req.body;
    const resutl = await updateFloodSensorUseCase({ 
      floodSensorId: parseInt(floodSensorId), 
      ...data
    });
    res.json(resutl);
  } catch (error) {
    console.error("Error updating flood sensor:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }

});


floodExpressApp.post("/flood-sensor", async (req: Request, res: Response) => {
  try {    
    const data  = req.body;
    const result = await addFloodSensorUseCase(data);
    res.json(result);
  } catch (error) {
    console.error("Error adding flood sensor:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});





