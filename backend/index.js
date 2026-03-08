import express from "express";
import { connect } from "mongoose";
import { config } from "dotenv";

// config();
const app = express();
const PORT = process.env.PORT || 4000;
const DBURI = process.env.DBURI || "mongodb://127.0.0.1:27017/test";

app.get('/',(req,res)=>{
    res.json({message:"Sending Simple JSON Response"});
})

ConnectDB();
async function ConnectDB() {
  try {
    await connect(DBURI);
    console.log("DB Connected");

    app.listen(PORT, () => {
      console.log("Server Started");
    });
  } catch (err) {
    console.log(err);
  }
}
