import { Pool } from "pg";
import { config } from "../config/config";

const pool = new Pool(config.dBConfig);

pool
  .connect()
  .then(() => {
    console.log("Connected to the database successfully.");
  })
  .catch((err) => {
    console.error("Failed to connect to the database:", err);
    process.exit(1);
  });

export default pool;
