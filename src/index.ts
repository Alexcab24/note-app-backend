import type { Request, Response } from "express";
import app from "./app.js";

import dotenv from "dotenv";
dotenv.config();
const PORT = process.env.PORT ?? '3001';





//punto de entrada de la app
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});

