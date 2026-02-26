const Interesado = require("../models/interesado");

class InteresadoController {
  static createInteresado = async (req, res) => {
    try {
      const datos = req.body;
      const emailExist = await Interesado.findOne({ email: datos.email });
      if (emailExist) {
        return res
          .status(400)
          .json({ ok: false, message: "Cuenta de Email registrada" });
      }
      const resp = await Interesado.create({ ...datos });
      res
        .status(200)
        .json({
          ok: true,
          data: resp,
          message: "Datos guardados correctamente",
        });
    } catch (error) {
      console.log(error);
    }
  };

  static listInteresados=async(req,res)=>{
    try {
          const interesados = await Interesado.find();
  res.json(interesados);
    } catch (error) {
        console.log(error);
    }
  }
}

module.exports = InteresadoController;
