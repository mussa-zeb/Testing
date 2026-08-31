import express from "express"
import UserModel from "../Model/User.model.js";


let router = express.Router();


router.post("/Login", async function (req, res) {

    let LoginDataApi = req.body;

    let LoginData = await UserModel.findOne(LoginDataApi)

    return res.json({ success: true, msg: "this LoingApi working", })

});

router.post("/registrrion" ,async function (req,res){

    let registrrionData= req.body;

    let registrrionDataApi = await UserModel.create(registrrionData)

     return res.json({ success: true, msg: "this registrrionApi working", })

})

export default router;