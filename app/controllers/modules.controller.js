class ModulesController {
  
  getModuleList = async (req, res) => {
    try {

      const db = req.dbIntance;
      const module = await db.modules.findAll();
 
      res.status(201).json({
        status: 'done',
        message: 'Modules processed',
        module
      });

    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };


}


module.exports = new ModulesController();