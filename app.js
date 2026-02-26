const express = require("express");
const bodyparser=require("body-parser");
const cors=require("cors");
const InteresadoRouter =require("./router/interesadoRoutes");

const app=express();

//import de los routings
/*  const AuthRouter=require("./router/auth");
const PacienteRouter=require("./router/pacienteRoute");  */

//configurar el body parser
app.use(bodyparser.urlencoded({extended:true}));
app.use(bodyparser.json());

//configure static folder
app.use(express.static("uploads"));

//Configurar HTTP cors
app.use(cors());

//configuracion de las rutas
app.use(`/api/`,InteresadoRouter);
//app.use('/api/',PacienteRouter); 

module.exports=app;