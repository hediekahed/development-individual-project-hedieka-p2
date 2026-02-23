'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Component extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {

  Component.belongsToMany(models.Build, {
    through: models.BuildComponent,
    foreignKey: "ComponentId"
  });

}

  }
  Component.init({
    name: DataTypes.STRING,
    brand: DataTypes.STRING,
    price: DataTypes.INTEGER,
    category: DataTypes.STRING,
    imageUrl: DataTypes.STRING,
    specs: DataTypes.JSONB
  }, {
    sequelize,
    modelName: 'Component',
  });
  return Component;
};