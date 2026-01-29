import dotenv from "dotenv";
import ConnectDB from "./db/index.js";
dotenv.config({
  path: "./.env",
});
import app from "./app.js";
const PORT = process.env.PORT || 3000;

ConnectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MONGODB CONNECTION ERROR", err);
    process.exit(1);
  });
