module.exports = (dbCon, Sequelize) => {
  const group_permission = dbCon.define(
    "group_permission", // Model name
    {
      group_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      module_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      can_add: {
        type: Sequelize.BOOLEAN
      },
      can_edit: {
        type: Sequelize.BOOLEAN
      },
      can_delete: {
        type: Sequelize.BOOLEAN
      },
      can_view: {
        type: Sequelize.BOOLEAN
      }

    },
    {
      tableName: "group_permission", // ตรงกับชื่อใน DB
      timestamps: false,
      indexes: [
        {
          unique: true,
          fields: ["group_id", "module_id"] // 🔐 คู่ key ที่ไม่ให้ซ้ำ
        }
      ],
      freezeTableName: true
    }
  );

  return group_permission;
};
