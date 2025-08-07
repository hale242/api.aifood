const fs = require("fs");
const path = require("path");
const { Sequelize } = require("sequelize"); // or import Sequelize from 'sequelize' if using ES modules

class CustomersController {
   getCustomers = async (req, res) => {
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
			const activeStatusFilter = req.query.active_status
			  ? { active_status: req.query.active_status }
			  : {};

        	const { rows: customer, count: totalCount } = await db.customers.findAndCountAll({
            	where: { status: 'Y', ...nameFilter, ...activeStatusFilter },
            	offset,
            	limit,
				order: [[sortField, sortDirection]],
        	});

        	res.json({
            	data: customer,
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

      if (req.file) {
        data.picture = req.file.filename;
      }

      await db.customers.create(data);
      res.status(201).json({ status: "done", message: "Customer added" });
    } catch (err) {
        console.error("CREATE CUSTOMER ERROR:", err);
        res.status(400).json({ message: err.message });
    }
  };

  edit = async (req, res) => {
    try {
      const db = req.dbIntance;
      const { customer_id } = req.body;
      const data = req.body;

      if (req.file) {
        data.picture = req.file.filename;
      }

      await db.customers.update(data, { where: { customer_id } });
      res.status(200).json({ status: "done", message: "Customer updated" });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

  view = async (req, res) => {
    try {
      const db = req.dbIntance;
      const { customer_id } = req.params;
      const customer = await db.customers.findByPk(customer_id);

      if (!customer) return res.status(404).json({ message: "Customer not found" });
      res.status(200).json(customer);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

    delete = async (req, res) => {
        try {
            const db = req.dbIntance;
            const { customer_id } = req.params;


            const rows = await db.customers.update({ status: 'N' } , { where: { customer_id: customer_id } });

            res.status(200).json({ status: "done", message: "Deleted successfully" });
        } catch (err) {
        res.status(400).json({ message: err.message });
        }
    };
	
	getCustomerOrders = async (req, res) => {
        try {
			let db = req.dbIntance;
            const { customer_id } = req.params;

            const page = parseInt(req.query.page) || 1;
        	const limit = parseInt(req.query.limit) || 10;
        	const offset = (page - 1) * limit;
			const sortField = req.query.sort || "createdAt";
			const sortDirection = req.query.dir === "asc" ? "ASC" : "DESC";
			const nameFilter = req.query.query
			  ? { name: { [Sequelize.Op.like]: `%${req.query.query}%` } }
			  : {};
			const activeStatusFilter = req.query.active_status
			  ? { active_status: req.query.active_status }
			  : {};

        	const { rows: customer_order, count: totalCount } = await db.customer_order.findAndCountAll({
            	where: { customer_id: customer_id, ...nameFilter, ...activeStatusFilter },
            	offset,
            	limit,
				order: [[sortField, sortDirection]],
				  include: [
					{
					  model: db.branchs,
					  as: 'branch', 
					  attributes: ['branch_name'],
					},
					 {
					  model: db.customers,
					  as: 'customer', 
					  attributes: ['name', 'phone'],
					},
				  ],
        	});

        	res.json({
            	data: customer_order,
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
}

module.exports = new CustomersController();
