const { Sequelize } = require("sequelize");

class CouponsController {
	getCoupons = async (req, res) => {
        try {
			let db = req.dbIntance;
            const page = parseInt(req.query.page) || 1;
        	const limit = parseInt(req.query.limit) || 10;
        	const offset = (page - 1) * limit;
			const sortField = req.query.sort || "createdAt";
			const sortDirection = req.query.dir === "asc" ? "ASC" : "DESC";
			const nameFilter = req.query.query
			  ? { campaign_name_th: { [Sequelize.Op.like]: `%${req.query.query}%` } }
			  : {};
			const activeStatusFilter = req.query.active_status
			  ? { active_status: req.query.active_status }
			  : {};
			
        	const { rows: coupons, count: totalCount } = await db.coupons.findAndCountAll({
            	where: { status: 'Y', ...nameFilter, ...activeStatusFilter },
            	offset,
            	limit,
				order: [[sortField, sortDirection]],
        	});

        	res.json({
            	data: coupons,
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
      await db.coupons.create(data);
      res.status(201).json({ status: "done", message: "Add successfully" });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

  edit = async (req, res) => {
    try {
      const db = req.dbIntance;
      const { coupon_id } = req.body;
      const data = req.body;

      const result = await db.coupons.update(data, {
        where: { coupon_id },
      });

      res.status(200).json({ status: "done", message: "Update successfully" });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

  view = async (req, res) => {
    try {
      const db = req.dbIntance;
      const { coupon_id } = req.params;

      const coupon = await db.coupons.findByPk(coupon_id);
      if (!coupon) {
        return res.status(404).json({ message: "Coupon not found" });
      }

      res.status(200).json(coupon);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

    delete = async (req, res) => {
        try {
        const db = req.dbIntance;
        const { coupon_id } = req.params;

        const rows = await db.coupons.update({ status: 'N' } , { where: { coupon_id: coupon_id } });

        res.status(200).json({ status: "done", message: "Deleted successfully" });
        } catch (err) {
        res.status(400).json({ message: err.message });
        }
    };
}

module.exports = new CouponsController();
