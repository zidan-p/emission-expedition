import { join, resolve } from "node:path";
import "reflect-metadata";



import express from "express";
import bodyParser from 'body-parser';
import cors from 'cors';
import { Request } from "express";
import historyApiFallback from "connect-history-api-fallback"
import { get } from "node:http";
import { AppConfig } from "app.config";
import { floodExpressApp } from "module/flood/flood.routes";
import { warehouseExpressApp } from "module/inventory/warehouse.routes";
import { itemExpressApp } from "module/item/item.routes";

// import flash =  require('connect-flash');

async function main(){
  const expressApp = express();

  
  const origin = [
    'http://localhost:5173',
  ];
  
  // expressApp.use(flash());
  // expressApp.use(bodyParser.json())
  // expressApp.use(bodyParser.urlencoded({ extended: true }))
  expressApp.use(express.urlencoded({ extended: true }))
  expressApp.use(express.json({
    verify: (req: Request, res: any, buf: any, encoding: any) => {

      // @ts-ignore
      req.rawBody = buf;
    }
  }))
  expressApp.use(cors({
    origin: String(process.env.NODE_ENV).toLowerCase() === "production" ? origin : "*",
    methods: ["GET", "POST", "DELETE", "UPDATE", "PUT", "PATCH"],
  }));
  
  // set the rewrite rule for
  if(String(process.env.NODE_ENV).toLowerCase() === "production"){
    expressApp.use(historyApiFallback({
      verbose: true,
      rewrites: [
        {
          from: /^\/api\/.*$/,
          to: (context) => context.parsedUrl.pathname!,  
        },
        {
          from: /^\/web\/.*$/,
          to: (context) => context.parsedUrl.pathname!,  
        },
        {
          from: "hello-world",
          to: (context) => context.parsedUrl.pathname!,  
        }
      ]
    }))
  
  }
  
  // server react app
  expressApp.get("/hello-world", (req,res) => res.json({
    message: "Welcome to flood monitoring system",
    view: "just use the " + AppConfig.AppUrl
  }));
  expressApp.use(express.static(resolve(__dirname, "../../view/dist")));
  expressApp.use(express.static(resolve(__dirname, "../public")));

  expressApp.use("/api", floodExpressApp);
  expressApp.use("/api", warehouseExpressApp);
  expressApp.use("/api", itemExpressApp);
  
  function checkBearer(req: Request){
  
    const header = req.headers["authorization"] as string;
    if(typeof header === "string"){
      const token = header.split(" ")[1];
    }
  
  }

  expressApp.use("*", (req, res, next) => {
    return res.status(404).json({ error: "not found, please check your url" });
  })

  // handler simple passport error
  expressApp.use((err, req, res, next) => {
    console.log("mencapai express error");
    if (err.name === 'AuthenticationError') {
      
  
      checkBearer(req);
  
      return res.status(401).json({
        success: false,
        statusCode: 401,
        data: null,
        message: 'Authentication failed', 
        error: err.message 
      });
    }

    
    console.error(err)
    return res.status(500).json({ error: err });
    // console.log(err);
    // next(err);
  });
  
  
  expressApp.listen(AppConfig.Port, () => {
    console.log(
      "server started with in port " + AppConfig.Port + ", see http://localhost:" + AppConfig.Port
    );
  });
  
  
}

main();