const { Sequelize } = require("sequelize");

class BranchsController {
	getBranchs = async (req, res) => {
        try {
			let db = req.dbIntance;
            const page = parseInt(req.query.page) || 1;
        	const limit = parseInt(req.query.limit) || 10;
        	const offset = (page - 1) * limit;
			const sortField = req.query.sort || "createdAt";
			const sortDirection = req.query.dir === "asc" ? "ASC" : "DESC";
			const nameFilter = req.query.query
			  ? { branch_name: { [Sequelize.Op.like]: `%${req.query.query}%` } }
			  : {};
			const activeStatusFilter = req.query.active_status
			  ? { active_status: req.query.active_status }
			  : {};
			
        	const { rows: branchs, count: totalCount } = await db.branchs.findAndCountAll({
            	where: { status: 'Y', ...nameFilter, ...activeStatusFilter },
            	offset,
            	limit,
				order: [[sortField, sortDirection]],
        	});

        	res.json({
            	data: branchs,
            	pagination: {
                	total: totalCount,
                	page,
                	limit,
            	},
        	});
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    };

  add = async (req, res) => {
    try {
      const db = req.dbIntance;
      const data = req.body;
      await db.branchs.create(data);
      res.status(201).json({ status: "done", message: "Add successfully" });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

  edit = async (req, res) => {
    try {
      const db = req.dbIntance;
      const { branch_id } = req.body;
      const data = req.body;

      const result = await db.branchs.update(data, {
        where: { branch_id },
      });

      res.status(200).json({ status: "done", message: "Update successfully" });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

  view = async (req, res) => {
    try {
      const db = req.dbIntance;
      const { branch_id } = req.params;

      const branch = await db.branchs.findByPk(branch_id);
      if (!branch) {
        return res.status(404).json({ message: "Branch not found" });
      }

      res.status(200).json(branch);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

    delete = async (req, res) => {
        try {
        const db = req.dbIntance;
        const { branch_id } = req.params;

        const rows = await db.branchs.update({ status: 'N' } , { where: { branch_id: branch_id } });

        res.status(200).json({ status: "done", message: "Deleted successfully" });
        } catch (err) {
        res.status(400).json({ message: err.message });
        }
    };
}

module.exports = new BranchsController();
