const { Build, Component, BuildComponent } = require("../models");

class BuildController {

  static async createBuild(req, res, next) {
    try {
      const { name } = req.body;

      const build = await Build.create({
        name,
        UserId: req.user.id,
        totalPrice: 0
      });

      res.status(201).json(build);

    } catch (err) {
      next(err);
    }
  }

  static async getMyBuilds(req, res, next) {
    try {

      const builds = await Build.findAll({
        where: { UserId: req.user.id },
        include: Component
      });

      res.json(builds);

    } catch (err) {
      next(err);
    }
  }
  static async addComponent(req, res, next) {
  try {

    const { id } = req.params;
    const { componentId } = req.body;

    const build = await Build.findByPk(id, {
      include: Component
    });

    if (!build) {
      return res.status(404).json({ message: "Build not found" });
    }

    const component = await Component.findByPk(componentId);

    if (!component) {
      return res.status(404).json({ message: "Component not found" });
    }

    // 🔥 RULE 1: MAX 1 PER CATEGORY
    const existingCategory = build.Components.find(
      comp => comp.category === component.category
    );

    if (existingCategory) {
      return res.status(400).json({
        message: `Category ${component.category} already exists in this build`
      });
    }

    // 🔥 RULE 2: SOCKET CHECK
    if (component.category === "motherboard") {
      const cpu = build.Components.find(c => c.category === "processor");
      if (cpu) {
        const cpuSpecs = JSON.parse(cpu.specs);
        const moboSpecs = JSON.parse(component.specs);

        if (cpuSpecs.socket !== moboSpecs.socket) {
          return res.status(400).json({
            message: "Socket not compatible with CPU"
          });
        }
      }
    }

    if (component.category === "processor") {
      const mobo = build.Components.find(c => c.category === "motherboard");
      if (mobo) {
        const cpuSpecs = JSON.parse(component.specs);
        const moboSpecs = JSON.parse(mobo.specs);

        if (cpuSpecs.socket !== moboSpecs.socket) {
          return res.status(400).json({
            message: "Socket not compatible with Motherboard"
          });
        }
      }
    }

    // 🔥 RULE 3: PSU WATTAGE CHECK (when adding PSU)
    if (component.category === "powersupply") {
      const vga = build.Components.find(c => c.category === "vga");
      if (vga) {
        const vgaSpecs = JSON.parse(vga.specs);
        const psuSpecs = JSON.parse(component.specs);

        if (psuSpecs.wattage < vgaSpecs.powerConsumption + 150) {
          return res.status(400).json({
            message: "PSU wattage not sufficient for VGA"
          });
        }
      }
    }

    // 🔥 RULE 4: PSU WATTAGE CHECK (when adding VGA)
    if (component.category === "vga") {
      const psu = build.Components.find(c => c.category === "powersupply");
      if (psu) {
        const vgaSpecs = JSON.parse(component.specs);
        const psuSpecs = JSON.parse(psu.specs);

        if (psuSpecs.wattage < vgaSpecs.powerConsumption + 150) {
          return res.status(400).json({
            message: "PSU wattage not sufficient for VGA"
          });
        }
      }
    }

    // ADD TO BUILD
    await BuildComponent.create({
      BuildId: id,
      ComponentId: componentId
    });

    // UPDATE TOTAL PRICE
    build.totalPrice += component.price;
    await build.save();

    res.json({ message: "Component added successfully" });

  } catch (err) {
    next(err);
  }
}

static async removeComponent(req, res, next) {
  try {

    const { id, componentId } = req.params;

    const build = await Build.findByPk(id, {
      include: Component
    });

    if (!build) {
      return res.status(404).json({ message: "Build not found" });
    }

    if (build.UserId !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const component = await Component.findByPk(componentId);

    if (!component) {
      return res.status(404).json({ message: "Component not found" });
    }

    await BuildComponent.destroy({
      where: {
        BuildId: id,
        ComponentId: componentId
      }
    });

    // Recalculate total price
    build.totalPrice -= component.price;
    await build.save();

    res.json({ message: "Component removed successfully" });

  } catch (err) {
    next(err);
  }
}
static async replaceComponent(req, res, next) {
  try {

    const { id, componentId } = req.params;
    const { newComponentId } = req.body;

    const build = await Build.findByPk(id, {
      include: Component
    });

    if (!build) {
      return res.status(404).json({ message: "Build not found" });
    }

    if (build.UserId !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const oldComponent = await Component.findByPk(componentId);
    const newComponent = await Component.findByPk(newComponentId);

    if (!oldComponent || !newComponent) {
      return res.status(404).json({ message: "Component not found" });
    }

    if (oldComponent.category !== newComponent.category) {
      return res.status(400).json({ message: "Category must be same" });
    }

    // Remove old
    await BuildComponent.destroy({
      where: { BuildId: id, ComponentId: componentId }
    });

    // Add new
    await BuildComponent.create({
      BuildId: id,
      ComponentId: newComponentId
    });

    // Update total price properly
    build.totalPrice = build.totalPrice - oldComponent.price + newComponent.price;
    await build.save();

    res.json({ message: "Component replaced successfully" });

  } catch (err) {
    next(err);
  }
}

static async recalculateTotal(buildId) {
  const components = await BuildComponent.findAll({
    where: { BuildId: buildId },
    include: Component
  });

  let total = 0;

  components.forEach(item => {
    total += item.Component.price;
  });

  await Build.update(
    { totalPrice: total },
    { where: { id: buildId } }
  );
}

}

module.exports = BuildController;
