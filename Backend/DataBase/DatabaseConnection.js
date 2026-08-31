import mongoose from "mongoose"

async function DatabaseConnection() {


  try {
    await mongoose.connect("mongodb://localhost:27017/Academy")
    console.log("The DB is running")
  }
  catch (error) {
    console.log("Error From DataBase")
  }

}

export default DatabaseConnection
