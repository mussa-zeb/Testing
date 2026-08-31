import mongoose from "mongoose"

async function DBConnection() {


  try {
    await mongoose.connect("mongodb://localhost:27017/Academy")
    console.log("The DB is running")
  }
  catch (error) {
    console.log("Error From DataBase")
  }

}

export default DBConnection