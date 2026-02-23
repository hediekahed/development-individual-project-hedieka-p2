'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BuildComponent extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {

  BuildComponent.belongsTo(models.Build, {
    foreignKey: "BuildId"
  });

  BuildComponent.belongsTo(models.Component, {
    foreignKey: "ComponentId"
  });

}

  }
  BuildComponent.init({
    BuildId: DataTypes.INTEGER,
    ComponentId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'BuildComponent',
  });
  return BuildComponent;
};