const express=require("express");
const InteresadoController=require("../controllers/InteresadoController");

const route=express.Router();

route.post("/interesado/create",InteresadoController.createInteresado);
route.get("/interesado/list",InteresadoController.listInteresados);

module.exports=route;