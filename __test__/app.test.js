const request = require("supertest");
const app = require("../app");
const { User, Component, Build, sequelize } = require("../models");

let token;

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe("AUTH TEST", () => {

  test("Register success", async () => {
    const response = await request(app)
      .post("/register")
      .send({
        username: "testuser",
        email: "test@mail.com",
        password: "123456"
      });

    expect(response.status).toBe(201);
  });

  test("Login success", async () => {
    const response = await request(app)
      .post("/login")
      .send({
        email: "test@mail.com",
        password: "123456"
      });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("access_token");

    token = response.body.access_token;
  });

  test("Login with invalid email", async () => {
    const response = await request(app)
      .post("/login")
      .send({
        email: "invalid@mail.com",
        password: "123456"
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email/password");
  });

  test("Login with invalid password", async () => {
    const response = await request(app)
      .post("/login")
      .send({
        email: "test@mail.com",
        password: "wrongpass"
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email/password");
  });

});

describe("COMPONENT TEST", () => {

  test("Get all components", async () => {
    const response = await request(app)
      .get("/components");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("Get components with category filter", async () => {
    // First create a component
    await Component.create({
      name: "Intel i7",
      category: "processor",
      price: 5000000,
      specs: JSON.stringify({ socket: "LGA1700", cores: 12 })
    });

    const response = await request(app)
      .get("/components?category=processor");

    expect(response.status).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0].category).toBe("processor");
    componentId = response.body[0].id;
  });

  test("Get components with search", async () => {
    const response = await request(app)
      .get("/components?search=Intel");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("Get components with price sort ascending", async () => {
    const response = await request(app)
      .get("/components?sort=price_asc");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("Get components with price sort descending", async () => {
    const response = await request(app)
      .get("/components?sort=price_desc");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

});

describe("BUILD TEST", () => {

  test("Create build", async () => {
    const response = await request(app)
      .post("/builds")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Gaming PC"
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("id");
    expect(response.body).toHaveProperty("name");
    buildId = response.body.id;
  });

  test("Get my builds", async () => {
    const response = await request(app)
      .get("/builds")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  test("Add component to build - processor", async () => {
    // Create processor component
    const processor = await Component.create({
      name: "Intel i5-13600K",
      category: "processor",
      price: 3000000,
      specs: JSON.stringify({ socket: "LGA1700", cores: 14 })
    });

    const response = await request(app)
      .post(`/builds/${buildId}/components`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        componentId: processor.id
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Component added successfully");
  });

  test("Add motherboard component", async () => {
    const motherboard = await Component.create({
      name: "ASUS ROG",
      category: "motherboard",
      price: 2000000,
      specs: JSON.stringify({ socket: "LGA1700", formFactor: "ATX" })
    });

    const response = await request(app)
      .post(`/builds/${buildId}/components`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        componentId: motherboard.id
      });

    expect(response.status).toBe(200);
  });

  test("Add VGA component", async () => {
    const vga = await Component.create({
      name: "RTX 4070",
      category: "vga",
      price: 8000000,
      specs: JSON.stringify({ memory: "12GB", powerConsumption: 200 })
    });

    const response = await request(app)
      .post(`/builds/${buildId}/components`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        componentId: vga.id
      });

    expect(response.status).toBe(200);
  });

  test("Add PSU component with sufficient wattage", async () => {
    const psu = await Component.create({
      name: "Corsair 750W",
      category: "powersupply",
      price: 1500000,
      specs: JSON.stringify({ wattage: 750 })
    });

    const response = await request(app)
      .post(`/builds/${buildId}/components`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        componentId: psu.id
      });

    expect(response.status).toBe(200);
  });

  test("Cannot add duplicate component category", async () => {
    const secondProcessor = await Component.create({
      name: "AMD Ryzen 7",
      category: "processor",
      price: 2800000,
      specs: JSON.stringify({ socket: "AM5", cores: 8 })
    });

    const response = await request(app)
      .post(`/builds/${buildId}/components`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        componentId: secondProcessor.id
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("already exists");
  });

  test("Remove component from build", async () => {
    // Get current build to find a component to remove
    const build = await Build.findByPk(buildId, { include: Component });
    const componentToRemove = build.Components[0];

    const response = await request(app)
      .delete(`/builds/${buildId}/components/${componentToRemove.id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Component removed successfully");
  });

  test("Replace component in build", async () => {
    const newProcessor = await Component.create({
      name: "Intel i9-13900K",
      category: "processor",
      price: 7000000,
      specs: JSON.stringify({ socket: "LGA1700", cores: 24 })
    });

    // Get current processor
    const build = await Build.findByPk(buildId, { include: Component });
    const currentProcessor = build.Components.find(c => c.category === "processor");

    const response = await request(app)
      .put(`/builds/${buildId}/components/${currentProcessor.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        newComponentId: newProcessor.id
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Component replaced successfully");
  });

});

describe("AI TEST", () => {

  test("AI recommend build - quota exceeded", async () => {
    const response = await request(app)
      .post("/ai/recommend")
      .set("Authorization", `Bearer ${token}`)
      .send({
        prompt: "I need a gaming PC for 1440p"
      });

    // Will return 429 if quota exceeded, or 200 if API works
    expect([200, 429]).toContain(response.status);
  });

});

describe("HOME TEST", () => {

  test("Get API status", async () => {
    const response = await request(app)
      .get("/");

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Pingame PC Builder API Running");
  });

});

describe("AUTHENTICATION ERROR CASES", () => {

  test("Create build without token", async () => {
    const response = await request(app)
      .post("/builds")
      .send({
        name: "Test Build"
      });

    expect(response.status).toBe(401);
  });

  test("Get builds without token", async () => {
    const response = await request(app)
      .get("/builds");

    expect(response.status).toBe(401);
  });

  test("Add component without token", async () => {
    const response = await request(app)
      .post("/builds/1/components")
      .send({
        componentId: 1
      });

    expect(response.status).toBe(401);
  });

  test("Delete component without token", async () => {
    const response = await request(app)
      .delete("/builds/1/components/1");

    expect(response.status).toBe(401);
  });

  test("Replace component without token", async () => {
    const response = await request(app)
      .put("/builds/1/components/1")
      .send({
        newComponentId: 2
      });

    expect(response.status).toBe(401);
  });

  test("Game search without token", async () => {
    const response = await request(app)
      .get("/games/search");

    expect(response.status).toBe(401);
  });

});

describe("VALIDATION ERROR CASES", () => {

  test("Add non-existent component to build", async () => {
    const response = await request(app)
      .post(`/builds/${buildId}/components`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        componentId: 99999
      });

    expect(response.status).toBe(404);
  });

  test("Add component non-existent build", async () => {
    const processor = await Component.findOne({ where: { category: "processor" } });

    const response = await request(app)
      .post(`/builds/99999/components`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        componentId: processor.id
      });

    expect(response.status).toBe(404);
  });

  test("Replace with non-existent component", async () => {
    const response = await request(app)
      .put(`/builds/${buildId}/components/1`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        newComponentId: 99999
      });

    expect(response.status).toBe(404);
  });

  test("Replace with different category component", async () => {
    const build = await Build.findByPk(buildId, { include: Component });
    const motherboard = build.Components.find(c => c.category === "motherboard");
    
    if (motherboard) {
      const vga = await Component.findOne({ where: { category: "vga" } });

      const response = await request(app)
        .put(`/builds/${buildId}/components/${motherboard.id}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          newComponentId: vga.id
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe("Category must be same");
    }
  });

});
