const { Component } = require("../models");
const { Op } = require("sequelize");

class ComponentController {

  static async getComponents(req, res, next) {
    try {

      const { category, search, sort } = req.query;

      const options = {
        where: {}
      };

      // FILTER CATEGORY
      if (category) {
        options.where.category = category;
      }

      // SEARCH NAME
      if (search) {
        options.where.name = {
          [Op.iLike]: `%${search}%`
        };
      }

      // SORT PRICE
      if (sort === "price_asc") {
        options.order = [["price", "ASC"]];
      }

      if (sort === "price_desc") {
        options.order = [["price", "DESC"]];
      }

      const components = await Component.findAll(options);

      res.json(components);

    } catch (err) {
      next(err);
    }
  }

}

module.exports = ComponentController;
