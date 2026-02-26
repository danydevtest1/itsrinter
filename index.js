const mongoose =require('mongoose');
const {DB_NAME,DB_HOST}=require('./constants');
const app=require("./app");

const port = process.env.PORT || 4000;
const uri=`mongodb+srv://danycambrano1_db_user:fVHDtpPtYLvLfsRp@interitsr.i05ifyx.mongodb.net/`;
mongoose.connect(uri)
.then(mongoose=>console.log("Conectado a la bd"))
.catch(error=>console.log(error));

app.listen(port, ()=>{
    console.log("--------------------------");
    console.log("---Api REST promo------");
     console.log("-------------------------");
     console.log(`http://localhost:${port}/api/`);
})