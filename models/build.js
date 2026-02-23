'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Build extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {

  Build.belongsTo(models.User, {
    foreignKey: "UserId"
  });

  Build.belongsToMany(models.Component, {
    through: models.BuildComponent,
    foreignKey: "BuildId"
  });

}

  }
  Build.init({
    name: DataTypes.STRING,
    totalPrice: DataTypes.INTEGER,
    UserId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Build',
  });
  return Build;
};