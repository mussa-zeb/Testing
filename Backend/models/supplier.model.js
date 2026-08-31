import mongoose from "mongoose"


let SupplierSchema = mongoose.Schema({
    Name: String
})



let Data = mongoose.model("Suppliers", SupplierSchema)
export default Data