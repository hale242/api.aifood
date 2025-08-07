var bcrypt  = require("bcryptjs");
// const https = require("request");
// const GF    = require("../middleware/GF");
const md5   = require("md5");
const { Sequelize } = require("sequelize");

class UsersController {

    addUser = async (req, res) => {
        try {
            let db = req.dbIntance;
       
            const data = req.body;
            
			data.password = md5(`${data.password}`);      // encrypt
            
			const user = await db.users.create(data);

            res.status(201).json({ status:'done',message: 'Add successfully' });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    };

    /* ---------- View (Get all / by id) ---------- */
    getUsers = async (req, res) => {
        try {
			let db = req.dbIntance;
            const page = parseInt(req.query.page) || 1;
        	const limit = parseInt(req.query.limit) || 10;
        	const offset = (page - 1) * limit;
    		const sortField = req.query.sort || "createdAt";
    		const sortDirection = req.query.dir === "asc" ? "ASC" : "DESC";
			const nameFilter = req.query.query
      			? { name: { [Sequelize.Op.like]: `%${req.query.query}%` } }
      			: {};
			const userGroupId = req.query.user_group_id
				? { user_group_id: req.query.user_group_id }
      			: {};
			const activeStatusFilter = req.query.active_status
				? { active_status: req.query.active_status }
      			: {};
			
        	const { rows: users, count: totalCount } = await db.users.findAndCountAll({
      			where: { status: "Y", ...nameFilter, ...userGroupId, ...activeStatusFilter },
            	offset,
            	limit,
				order: [[sortField, sortDirection]],
        	});

        	res.json({
            	data: users,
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

    getUserById = async (req, res) => {
        try {
            let db = req.dbIntance;
            const user = await db.users.findByPk(req.params.id);
            if (!user) return res.status(404).json({ message: 'User not found' });
            res.json(user);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    };

    /* ---------- Edit (Update) ---------- */
    updateUser = async (req, res) => {
        try {
            let db = req.dbIntance;
            const { id } = req.params;
            const updates = { ...req.body };

            if (updates.password) {
                updates.password = md5(`${updates.password}`);
            }

            const [rows] = await db.users.update(updates, { where: { user_id: id } });
            if (!rows) return res.status(404).json({status:'fail',message: 'User not found' });

            res.json({ status:'done',message: 'Update successfully' });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    };

    /* ---------- Edit (Update Status) ---------- */
    updateStatusUser = async (req, res) => {
        try {
            let db = req.dbIntance;
            const { id } = req.params;
            const updates = { ...req.body };

            const [rows] = await db.users.update(updates, { where: { user_id: id } });
            if (!rows) return res.status(404).json({status:'fail',message: 'User not found' });

            res.json({ status:'done',message: 'Update Status successfully' });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    };

    /* ---------- Delete ---------- */
    deleteUser = async (req, res) => {
        try {
            let db = req.dbIntance;
            const { id } = req.params;

            const rows = await db.users.update({ status: 'N' } , { where: { user_id: id } });
            if (!rows) return res.status(404).json({ message: 'User not found' });

            res.json({ status:'done',message: 'Deleted successfully' });

        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    };

}

module.exports = new UsersController();