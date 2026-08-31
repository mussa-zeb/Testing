import mongoose from "mongoose"


let CustomerSchema = mongoose.Schema({
    Name: String
})



let Data = mongoose.model("Customer", CustomerSchema)
export default Data