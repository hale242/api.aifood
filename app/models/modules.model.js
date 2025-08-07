module.exports = (dbCon, Sequelize) => {
  const modules = dbCon.define(
    "modules", // Model name
    {
      module_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
      },
      modulesub_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      module_type: {
        type: Sequelize.STRING,
      },
      module_name_th: {
        type: Sequelize.STRING,
      },
      module_name_en: {
        type: Sequelize.STRING,
      },
      module_permission_name_th: {
        type: Sequelize.STRING,
      }

    },
    {
      tableName: "modules",
      timestamps: false, 
      freezeTableName: true
    }
  );

  return modules;
};
