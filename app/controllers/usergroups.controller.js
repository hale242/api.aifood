const { Sequelize } = require("sequelize");

class UserGroupsController {
  
  // Add new group
  addGroup = async (req, res) => {
    try {
      let db = req.dbIntance;
      const data = req.body;
      const result = await db.user_groups.create(data);

      if(result.group_id > 0){
        var group_id = result.group_id;
        var permissions = data.permissions;
        var group_permission = await this.setPermissions(db, group_id,permissions,res);
      }

      res.status(201).json({ status: 'done', message: 'Add successfully' });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

  // View all groups
  viewGroups = async (req, res) => {
    try {
      let db = req.dbIntance;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;
      const sortField = req.query.sort || "createdAt";
      const sortDirection = req.query.dir === "asc" ? "ASC" : "DESC";
      const nameFilter = req.query.query
        ? { group_name: { [Sequelize.Op.like]: `%${req.query.query}%` } }
        : {};
      const activeStatusFilter = req.query.active_status
        ? { active_status: req.query.active_status }
        : {};

      const { rows: groups, count: totalCount } = await db.user_groups.findAndCountAll({
        where: { status: "Y", ...nameFilter, ...activeStatusFilter },
        offset,
        limit,
        order: [[sortField, sortDirection]],
      });

      res.json({
        data: groups,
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
 
  // View one group by ID
  viewGroupById = async (req, res) => {
    try {
      let db = req.dbIntance;
      const group = await db.user_groups.findByPk(req.params.id);
      if (!group) return res.status(404).json({ message: 'Group not found' });
      res.json(group);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  // Edit group
  editGroup = async (req, res) => {
    try {
      let db = req.dbIntance;
      const { id } = req.params;
      const updates = req.body;

      const [affected] = await db.user_groups.update(updates, { where: { group_id: Number(id) } });
      
      if (affected === 0) return res.status(404).json({ message: 'Group not found' });

      if(Number(id) > 0){
        var group_id = Number(id);
        var permissions = updates.permissions;
        var group_permission = await this.setPermissions(db, group_id,permissions,res);
      }

      res.json({ status: 'done', message: 'Updated successfully' });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

  updateStatusGroup = async (req, res) => {
    try {
      let db = req.dbIntance;
      const { id } = req.params;
      const updates = req.body;

      const [affected] = await db.user_groups.update(updates, { where: { group_id: Number(id) } });
      if (affected === 0) return res.status(404).json({ message: 'Group not found' });

      res.json({ status: 'done', message: 'Updated Status successfully' });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };

  // Delete group (soft delete)
  deleteGroup = async (req, res) => {
    try {
      let db = req.dbIntance;
      const { id } = req.params;

      const [affected] = await db.user_groups.update({ status: 'N' }, { where: { group_id: Number(id) } });
      if (affected === 0) return res.status(404).json({ message: 'Group not found' });

      res.json({ status: 'done', message: 'Deleted successfully' });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  // Add or Update permissions for a module

  setPermissions = async (db, group_id,permissions,res) => {
    try {

      if (!group_id || !Array.isArray(permissions)) {
        return res.status(400).json({ message: 'Invalid request format' });
      }

      await db.group_permission.destroy({ where: { group_id: group_id } });

      const results = [];
      
      for (const item of permissions) {
        const {
          module_id,
          can_add = false,
          can_edit = false,
          can_delete = false,
          can_view = false
        } = item;

        const [record, created] = await db.group_permission.upsert({
          group_id,
          module_id,
          can_add,
          can_edit,
          can_delete,
          can_view
        }, { returning: true });

        results.push({
          module_id,
          status: created ? 'created' : 'updated'
        });
      }

      res.status(201).json({
        status: 'done',
        message: 'Permissions processed',
        results
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  // Get permission for group/module
  getPermission = async (req, res) => {
    try {
      const db = req.dbIntance;
      const group_id  = req.params.id;
      const module_id  = req.params.module_id;

      const permission = await db.group_permission.findOne({
        where: { group_id : group_id, module_id : module_id}
      });

      if (!permission) return res.status(404).json({ message: 'Permission not found' });

      res.status(201).json({
        status: 'done',
        message: 'Permissions processed',
        permission
      });
  
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  // Get all permissions for a group
  getAllPermissions = async (req, res) => {
    try {
      const db = req.dbIntance;
      const group_id  = req.params.id;

      const permissions = await db.group_permission.findAll({
        where: { group_id: Number(group_id) }
      });
      
      res.status(201).json({
        status: 'done',
        message: 'Permissions processed',
        permissions
      });

    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  // Delete permission for a specific module/group
  deletePermission = async (req, res) => {
    try {
      const db = req.dbIntance;
      const { id } = req.params;

      const deleted = await db.group_permission.destroy({ where: { id } });
      if (!deleted) return res.status(404).json({ message: 'Permission not found' });

      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };


  

}


module.exports = new UserGroupsController();