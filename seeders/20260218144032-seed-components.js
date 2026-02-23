'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    const now = new Date();

    const components = [

    // ================= PROCESSOR (10) =================
    { name:"Ryzen 5 5600X", brand:"AMD", price:2800000, category:"processor", imageUrl:"https://images.unsplash.com/photo-1639762681033-6461502b8bab?w=400&q=80", specs: JSON.stringify({ socket:"AM4", cores:6, threads:12 }), createdAt:now, updatedAt:now },
    { name:"Ryzen 7 5700X", brand:"AMD", price:3500000, category:"processor", imageUrl:"https://images.unsplash.com/photo-1640321356578-f8e2db58cf98?w=400&q=80", specs: JSON.stringify({ socket:"AM4", cores:8, threads:16 }), createdAt:now, updatedAt:now },
    { name:"Ryzen 9 5900X", brand:"AMD", price:5200000, category:"processor", imageUrl:"https://images.unsplash.com/photo-1639762681033-6461502b8bab?w=400&q=80", specs: JSON.stringify({ socket:"AM4", cores:12, threads:24 }), createdAt:now, updatedAt:now },
    { name:"Ryzen 5 5600G", brand:"AMD", price:2300000, category:"processor", imageUrl:"https://images.unsplash.com/photo-1640321356578-f8e2db58cf98?w=400&q=80", specs: JSON.stringify({ socket:"AM4", cores:6, threads:12 }), createdAt:now, updatedAt:now },
    { name:"Ryzen 7 5800X3D", brand:"AMD", price:6000000, category:"processor", imageUrl:"https://images.unsplash.com/photo-1639762681033-6461502b8bab?w=400&q=80", specs: JSON.stringify({ socket:"AM4", cores:8, threads:16 }), createdAt:now, updatedAt:now },
    { name:"Ryzen 5 7600", brand:"AMD", price:3300000, category:"processor", imageUrl:"https://images.unsplash.com/photo-1640321356578-f8e2db58cf98?w=400&q=80", specs: JSON.stringify({ socket:"AM5", cores:6, threads:12 }), createdAt:now, updatedAt:now },
    { name:"Ryzen 7 7700X", brand:"AMD", price:4800000, category:"processor", imageUrl:"https://images.unsplash.com/photo-1639762681033-6461502b8bab?w=400&q=80", specs: JSON.stringify({ socket:"AM5", cores:8, threads:16 }), createdAt:now, updatedAt:now },
    { name:"Ryzen 9 7900X", brand:"AMD", price:6500000, category:"processor", imageUrl:"https://images.unsplash.com/photo-1640321356578-f8e2db58cf98?w=400&q=80", specs: JSON.stringify({ socket:"AM5", cores:12, threads:24 }), createdAt:now, updatedAt:now },
    { name:"Ryzen 7 7800X3D", brand:"AMD", price:7200000, category:"processor", imageUrl:"https://images.unsplash.com/photo-1639762681033-6461502b8bab?w=400&q=80", specs: JSON.stringify({ socket:"AM5", cores:8, threads:16 }), createdAt:now, updatedAt:now },
    { name:"Ryzen 9 7950X", brand:"AMD", price:9500000, category:"processor", imageUrl:"https://images.unsplash.com/photo-1640321356578-f8e2db58cf98?w=400&q=80", specs: JSON.stringify({ socket:"AM5", cores:16, threads:32 }), createdAt:now, updatedAt:now },

    // ================= MOTHERBOARD (10) =================
    { name:"MSI B550 Tomahawk", brand:"MSI", price:2300000, category:"motherboard", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ socket:"AM4", chipset:"B550" }), createdAt:now, updatedAt:now },
    { name:"ASUS ROG Strix B550-F", brand:"ASUS", price:2500000, category:"motherboard", imageUrl:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80", specs: JSON.stringify({ socket:"AM4", chipset:"B550" }), createdAt:now, updatedAt:now },
    { name:"Gigabyte B550 Aorus Elite", brand:"GIGABYTE", price:2400000, category:"motherboard", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ socket:"AM4", chipset:"B550" }), createdAt:now, updatedAt:now },
    { name:"ASRock B550 Steel Legend", brand:"ASROCK", price:2200000, category:"motherboard", imageUrl:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80", specs: JSON.stringify({ socket:"AM4", chipset:"B550" }), createdAt:now, updatedAt:now },
    { name:"MSI B650 Gaming Plus", brand:"MSI", price:3900000, category:"motherboard", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ socket:"AM5", chipset:"B650" }), createdAt:now, updatedAt:now },
    { name:"ASUS ROG Strix B650-A", brand:"ASUS", price:4200000, category:"motherboard", imageUrl:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80", specs: JSON.stringify({ socket:"AM5", chipset:"B650" }), createdAt:now, updatedAt:now },
    { name:"Gigabyte B650 Aorus Elite", brand:"GIGABYTE", price:4100000, category:"motherboard", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ socket:"AM5", chipset:"B650" }), createdAt:now, updatedAt:now },
    { name:"ASRock B650 Pro RS", brand:"ASROCK", price:3800000, category:"motherboard", imageUrl:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80", specs: JSON.stringify({ socket:"AM5", chipset:"B650" }), createdAt:now, updatedAt:now },
    { name:"MSI X670E Carbon", brand:"MSI", price:6500000, category:"motherboard", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ socket:"AM5", chipset:"X670E" }), createdAt:now, updatedAt:now },
    { name:"ASUS TUF X670E-Plus", brand:"ASUS", price:6300000, category:"motherboard", imageUrl:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80", specs: JSON.stringify({ socket:"AM5", chipset:"X670E" }), createdAt:now, updatedAt:now },

    // ================= VGA (10) =================
    { name:"RTX 4060", brand:"MSI", price:5200000, category:"vga", imageUrl:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80", specs: JSON.stringify({ vram:"8GB", powerConsumption:160 }), createdAt:now, updatedAt:now },
    { name:"RTX 4060 Ti", brand:"ASUS", price:6500000, category:"vga", imageUrl:"https://images.unsplash.com/photo-1622293182086-7f3a7dc9b193?w=400&q=80", specs: JSON.stringify({ vram:"8GB", powerConsumption:165 }), createdAt:now, updatedAt:now },
    { name:"RTX 4070", brand:"GIGABYTE", price:9000000, category:"vga", imageUrl:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80", specs: JSON.stringify({ vram:"12GB", powerConsumption:200 }), createdAt:now, updatedAt:now },
    { name:"RTX 4070 Super", brand:"COLORFUL", price:10500000, category:"vga", imageUrl:"https://images.unsplash.com/photo-1622293182086-7f3a7dc9b193?w=400&q=80", specs: JSON.stringify({ vram:"12GB", powerConsumption:220 }), createdAt:now, updatedAt:now },
    { name:"RTX 4080", brand:"ASUS", price:18000000, category:"vga", imageUrl:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80", specs: JSON.stringify({ vram:"16GB", powerConsumption:320 }), createdAt:now, updatedAt:now },
    { name:"RTX 4080 Super", brand:"MSI", price:19500000, category:"vga", imageUrl:"https://images.unsplash.com/photo-1622293182086-7f3a7dc9b193?w=400&q=80", specs: JSON.stringify({ vram:"16GB", powerConsumption:340 }), createdAt:now, updatedAt:now },
    { name:"RTX 4090", brand:"GIGABYTE", price:29000000, category:"vga", imageUrl:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80", specs: JSON.stringify({ vram:"24GB", powerConsumption:450 }), createdAt:now, updatedAt:now },
    { name:"RTX 5060", brand:"COLORFUL", price:6000000, category:"vga", imageUrl:"https://images.unsplash.com/photo-1622293182086-7f3a7dc9b193?w=400&q=80", specs: JSON.stringify({ vram:"8GB", powerConsumption:170 }), createdAt:now, updatedAt:now },
    { name:"RTX 5070", brand:"MSI", price:11000000, category:"vga", imageUrl:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80", specs: JSON.stringify({ vram:"12GB", powerConsumption:250 }), createdAt:now, updatedAt:now },
    { name:"RTX 5080", brand:"ASUS", price:21000000, category:"vga", imageUrl:"https://images.unsplash.com/photo-1622293182086-7f3a7dc9b193?w=400&q=80", specs: JSON.stringify({ vram:"16GB", powerConsumption:360 }), createdAt:now, updatedAt:now },

    // ================= RAM (10) =================
    { name:"Corsair Vengeance 16GB DDR4", brand:"CORSAIR", price:900000, category:"ram", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ type:"DDR4", capacity:"16GB", speed:"3200MHz" }), createdAt:now, updatedAt:now },
    { name:"Corsair Vengeance 32GB DDR5", brand:"CORSAIR", price:1800000, category:"ram", imageUrl:"https://images.unsplash.com/photo-1571707527967-e2afd4f2d7a2?w=400&q=80", specs: JSON.stringify({ type:"DDR5", capacity:"32GB", speed:"5600MHz" }), createdAt:now, updatedAt:now },
    { name:"ADATA XPG D50 16GB DDR4", brand:"ADATA XPG", price:850000, category:"ram", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ type:"DDR4", capacity:"16GB", speed:"3200MHz" }), createdAt:now, updatedAt:now },
    { name:"ADATA XPG Lancer 32GB DDR5", brand:"ADATA XPG", price:1900000, category:"ram", imageUrl:"https://images.unsplash.com/photo-1571707527967-e2afd4f2d7a2?w=400&q=80", specs: JSON.stringify({ type:"DDR5", capacity:"32GB", speed:"6000MHz" }), createdAt:now, updatedAt:now },
    { name:"TEAMGROUP T-Force 16GB DDR4", brand:"TEAMGROUP", price:800000, category:"ram", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ type:"DDR4", capacity:"16GB", speed:"3200MHz" }), createdAt:now, updatedAt:now },
    { name:"TEAMGROUP Delta 32GB DDR5", brand:"TEAMGROUP", price:1700000, category:"ram", imageUrl:"https://images.unsplash.com/photo-1571707527967-e2afd4f2d7a2?w=400&q=80", specs: JSON.stringify({ type:"DDR5", capacity:"32GB", speed:"6000MHz" }), createdAt:now, updatedAt:now },
    { name:"Corsair Dominator 32GB DDR5", brand:"CORSAIR", price:2200000, category:"ram", imageUrl:"https://images.unsplash.com/photo-1571707527967-e2afd4f2d7a2?w=400&q=80", specs: JSON.stringify({ type:"DDR5", capacity:"32GB", speed:"6200MHz" }), createdAt:now, updatedAt:now },
    { name:"ADATA XPG Spectrix 16GB DDR4", brand:"ADATA XPG", price:870000, category:"ram", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ type:"DDR4", capacity:"16GB", speed:"3600MHz" }), createdAt:now, updatedAt:now },
    { name:"TEAMGROUP Vulcan 16GB DDR4", brand:"TEAMGROUP", price:750000, category:"ram", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ type:"DDR4", capacity:"16GB", speed:"3000MHz" }), createdAt:now, updatedAt:now },
    { name:"Corsair Vengeance RGB 32GB DDR5", brand:"CORSAIR", price:2100000, category:"ram", imageUrl:"https://images.unsplash.com/photo-1571707527967-e2afd4f2d7a2?w=400&q=80", specs: JSON.stringify({ type:"DDR5", capacity:"32GB", speed:"6000MHz" }), createdAt:now, updatedAt:now },

    // ================= POWERSUPPLY (10) =================
    { name:"XPG Pylon 650W", brand:"XPG PYLON", price:900000, category:"powersupply", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ wattage:650 }), createdAt:now, updatedAt:now },
    { name:"MSI MAG 750W", brand:"MSI", price:1200000, category:"powersupply", imageUrl:"https://images.unsplash.com/photo-1611532736579-2df1403e1cf1?w=400&q=80", specs: JSON.stringify({ wattage:750 }), createdAt:now, updatedAt:now },
    { name:"Aerocool 700W Bronze", brand:"AEROCOOL", price:850000, category:"powersupply", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ wattage:700 }), createdAt:now, updatedAt:now },
    { name:"Montech 650W Gold", brand:"MONTECH", price:1100000, category:"powersupply", imageUrl:"https://images.unsplash.com/photo-1611532736579-2df1403e1cf1?w=400&q=80", specs: JSON.stringify({ wattage:650 }), createdAt:now, updatedAt:now },
    { name:"FSP Hydro 750W", brand:"FSP", price:1300000, category:"powersupply", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ wattage:750 }), createdAt:now, updatedAt:now },
    { name:"Deepcool PK650D", brand:"DEEPCOOL", price:950000, category:"powersupply", imageUrl:"https://images.unsplash.com/photo-1611532736579-2df1403e1cf1?w=400&q=80", specs: JSON.stringify({ wattage:650 }), createdAt:now, updatedAt:now },
    { name:"XPG Pylon 750W", brand:"XPG PYLON", price:1150000, category:"powersupply", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ wattage:750 }), createdAt:now, updatedAt:now },
    { name:"MSI MPG 850W", brand:"MSI", price:1700000, category:"powersupply", imageUrl:"https://images.unsplash.com/photo-1611532736579-2df1403e1cf1?w=400&q=80", specs: JSON.stringify({ wattage:850 }), createdAt:now, updatedAt:now },
    { name:"Montech 850W Gold", brand:"MONTECH", price:1600000, category:"powersupply", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ wattage:850 }), createdAt:now, updatedAt:now },
    { name:"FSP Hydro 1000W", brand:"FSP", price:2200000, category:"powersupply", imageUrl:"https://images.unsplash.com/photo-1611532736579-2df1403e1cf1?w=400&q=80", specs: JSON.stringify({ wattage:1000 }), createdAt:now, updatedAt:now },

    // ================= FAN (10) =================
    { name:"Lian Li UNI Fan SL120", brand:"LIANLI", price:450000, category:"fan", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ size:"120mm", rpm:1900 }), createdAt:now, updatedAt:now },
    { name:"DarkFlash C6 RGB", brand:"DARKFLASH", price:150000, category:"fan", imageUrl:"https://images.unsplash.com/photo-1611532736579-2df1403e1cf1?w=400&q=80", specs: JSON.stringify({ size:"120mm", rpm:1200 }), createdAt:now, updatedAt:now },
    { name:"MSI Silent Gale P12", brand:"MSI", price:300000, category:"fan", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ size:"120mm", rpm:2000 }), createdAt:now, updatedAt:now },
    { name:"Deepcool FK120", brand:"DEEPCOOL", price:200000, category:"fan", imageUrl:"https://images.unsplash.com/photo-1611532736579-2df1403e1cf1?w=400&q=80", specs: JSON.stringify({ size:"120mm", rpm:1850 }), createdAt:now, updatedAt:now },
    { name:"Lian Li UNI Fan SL140", brand:"LIANLI", price:500000, category:"fan", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ size:"140mm", rpm:1800 }), createdAt:now, updatedAt:now },
    { name:"DarkFlash DR12 Pro", brand:"DARKFLASH", price:180000, category:"fan", imageUrl:"https://images.unsplash.com/photo-1611532736579-2df1403e1cf1?w=400&q=80", specs: JSON.stringify({ size:"120mm", rpm:1300 }), createdAt:now, updatedAt:now },
    { name:"MSI Torx Fan 4.0", brand:"MSI", price:320000, category:"fan", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ size:"120mm", rpm:2100 }), createdAt:now, updatedAt:now },
    { name:"Deepcool CF120 Plus", brand:"DEEPCOOL", price:250000, category:"fan", imageUrl:"https://images.unsplash.com/photo-1611532736579-2df1403e1cf1?w=400&q=80", specs: JSON.stringify({ size:"120mm", rpm:1800 }), createdAt:now, updatedAt:now },
    { name:"Lian Li Bora Digital", brand:"LIANLI", price:470000, category:"fan", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ size:"120mm", rpm:1700 }), createdAt:now, updatedAt:now },
    { name:"DarkFlash Aurora DR12", brand:"DARKFLASH", price:160000, category:"fan", imageUrl:"https://images.unsplash.com/photo-1611532736579-2df1403e1cf1?w=400&q=80", specs: JSON.stringify({ size:"120mm", rpm:1400 }), createdAt:now, updatedAt:now },

    // ================= CASING (10) =================
    { name:"Montech Air 100", brand:"MONTECH", price:750000, category:"casing", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ formFactor:"ATX" }), createdAt:now, updatedAt:now },
    { name:"DarkFlash DLX21", brand:"DARKFLASH", price:800000, category:"casing", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ formFactor:"ATX" }), createdAt:now, updatedAt:now },
    { name:"Deepcool CH510", brand:"DEEPCOOL", price:900000, category:"casing", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ formFactor:"ATX" }), createdAt:now, updatedAt:now },
    { name:"Fractal Pop Air", brand:"FRACTAL", price:1500000, category:"casing", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ formFactor:"ATX" }), createdAt:now, updatedAt:now },
    { name:"Montech Sky One", brand:"MONTECH", price:1300000, category:"casing", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ formFactor:"ATX" }), createdAt:now, updatedAt:now },
    { name:"DarkFlash DK351", brand:"DARKFLASH", price:700000, category:"casing", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ formFactor:"ATX" }), createdAt:now, updatedAt:now },
    { name:"Deepcool Matrexx 55", brand:"DEEPCOOL", price:850000, category:"casing", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ formFactor:"ATX" }), createdAt:now, updatedAt:now },
    { name:"Fractal Meshify C", brand:"FRACTAL", price:1700000, category:"casing", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ formFactor:"ATX" }), createdAt:now, updatedAt:now },
    { name:"Montech X3 Mesh", brand:"MONTECH", price:950000, category:"casing", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ formFactor:"ATX" }), createdAt:now, updatedAt:now },
    { name:"Deepcool CG560", brand:"DEEPCOOL", price:1200000, category:"casing", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ formFactor:"ATX" }), createdAt:now, updatedAt:now },

    // ================= SSD (10) =================
    { name:"ADATA SX8200 1TB", brand:"ADATA", price:1200000, category:"ssd", imageUrl:"https://images.unsplash.com/photo-1635321238845-f2b8676e0c74?w=400&q=80", specs: JSON.stringify({ capacity:"1TB", type:"NVMe" }), createdAt:now, updatedAt:now },
    { name:"TEAMGROUP MP33 1TB", brand:"TEAMGROUP", price:1100000, category:"ssd", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ capacity:"1TB", type:"NVMe" }), createdAt:now, updatedAt:now },
    { name:"MSI Spatium M450 1TB", brand:"MSI", price:1300000, category:"ssd", imageUrl:"https://images.unsplash.com/photo-1635321238845-f2b8676e0c74?w=400&q=80", specs: JSON.stringify({ capacity:"1TB", type:"NVMe" }), createdAt:now, updatedAt:now },
    { name:"Kingston NV2 1TB", brand:"KINGSTON", price:1150000, category:"ssd", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ capacity:"1TB", type:"NVMe" }), createdAt:now, updatedAt:now },
    { name:"ADATA Legend 960 2TB", brand:"ADATA", price:2200000, category:"ssd", imageUrl:"https://images.unsplash.com/photo-1635321238845-f2b8676e0c74?w=400&q=80", specs: JSON.stringify({ capacity:"2TB", type:"NVMe" }), createdAt:now, updatedAt:now },
    { name:"TEAMGROUP Cardea A440 2TB", brand:"TEAMGROUP", price:2400000, category:"ssd", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ capacity:"2TB", type:"NVMe" }), createdAt:now, updatedAt:now },
    { name:"MSI Spatium M480 2TB", brand:"MSI", price:2500000, category:"ssd", imageUrl:"https://images.unsplash.com/photo-1635321238845-f2b8676e0c74?w=400&q=80", specs: JSON.stringify({ capacity:"2TB", type:"NVMe" }), createdAt:now, updatedAt:now },
    { name:"Kingston KC3000 2TB", brand:"KINGSTON", price:2600000, category:"ssd", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ capacity:"2TB", type:"NVMe" }), createdAt:now, updatedAt:now },
    { name:"ADATA SX6000 512GB", brand:"ADATA", price:650000, category:"ssd", imageUrl:"https://images.unsplash.com/photo-1635321238845-f2b8676e0c74?w=400&q=80", specs: JSON.stringify({ capacity:"512GB", type:"NVMe" }), createdAt:now, updatedAt:now },
    { name:"TEAMGROUP CX2 1TB", brand:"TEAMGROUP", price:900000, category:"ssd", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ capacity:"1TB", type:"SATA" }), createdAt:now, updatedAt:now },

    // ================= MONITOR (10) =================
    { name:"ASUS TUF VG249Q 144Hz", brand:"ASUS", price:2800000, category:"monitor", imageUrl:"-", specs: JSON.stringify({ size:"24", refreshRate:144 }), createdAt:now, updatedAt:now },
    { name:"MSI G241 144Hz", brand:"MSI", price:2600000, category:"monitor", imageUrl:"-", specs: JSON.stringify({ size:"24", refreshRate:144 }), createdAt:now, updatedAt:now },
    { name:"Gigabyte G24F 165Hz", brand:"GIGABYTE", price:3000000, category:"monitor", imageUrl:"-", specs: JSON.stringify({ size:"24", refreshRate:165 }), createdAt:now, updatedAt:now },
    { name:"AOC 24G2 144Hz", brand:"AOC", price:2500000, category:"monitor", imageUrl:"-", specs: JSON.stringify({ size:"24", refreshRate:144 }), createdAt:now, updatedAt:now },
    { name:"ASUS VG27AQ 165Hz", brand:"ASUS", price:5500000, category:"monitor", imageUrl:"-", specs: JSON.stringify({ size:"27", refreshRate:165 }), createdAt:now, updatedAt:now },
    { name:"MSI Optix MAG274QRF 165Hz", brand:"MSI", price:6000000, category:"monitor", imageUrl:"-", specs: JSON.stringify({ size:"27", refreshRate:165 }), createdAt:now, updatedAt:now },
    { name:"Gigabyte M27Q 170Hz", brand:"GIGABYTE", price:6200000, category:"monitor", imageUrl:"-", specs: JSON.stringify({ size:"27", refreshRate:170 }), createdAt:now, updatedAt:now },
    { name:"AOC CQ27G2 144Hz", brand:"AOC", price:4800000, category:"monitor", imageUrl:"-", specs: JSON.stringify({ size:"27", refreshRate:144 }), createdAt:now, updatedAt:now },
    { name:"ASUS ROG XG27AQM 240Hz", brand:"ASUS", price:9500000, category:"monitor", imageUrl:"-", specs: JSON.stringify({ size:"27", refreshRate:240 }), createdAt:now, updatedAt:now },
    { name:"MSI MPG 321UR 144Hz", brand:"MSI", price:12000000, category:"monitor", imageUrl:"-", specs: JSON.stringify({ size:"32", refreshRate:144 }), createdAt:now, updatedAt:now },
        
    // ================= PC COOLER (10) =================
    { name:"MSI MAG CoreLiquid 240R", brand:"MSI", price:1500000, category:"cooler", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ type:"Liquid", radiator:"240mm", socketSupport:["AM4","AM5"] }), createdAt:now, updatedAt:now },
    { name:"MSI MAG CoreLiquid 360R", brand:"MSI", price:2000000, category:"cooler", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ type:"Liquid", radiator:"360mm", socketSupport:["AM4","AM5"] }), createdAt:now, updatedAt:now },

    { name:"Deepcool AK400", brand:"DEEPCOOL", price:450000, category:"cooler", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ type:"Air", fanSize:"120mm", socketSupport:["AM4","AM5"] }), createdAt:now, updatedAt:now },
    { name:"Deepcool AK620", brand:"DEEPCOOL", price:900000, category:"cooler", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ type:"Air", fanSize:"120mm Dual", socketSupport:["AM4","AM5"] }), createdAt:now, updatedAt:now },
    { name:"Deepcool LS720", brand:"DEEPCOOL", price:2100000, category:"cooler", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ type:"Liquid", radiator:"360mm", socketSupport:["AM4","AM5"] }), createdAt:now, updatedAt:now },

    { name:"Lian Li Galahad 240", brand:"LIANLI", price:1800000, category:"cooler", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ type:"Liquid", radiator:"240mm", socketSupport:["AM4","AM5"] }), createdAt:now, updatedAt:now },
    { name:"Lian Li Galahad 360", brand:"LIANLI", price:2300000, category:"cooler", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ type:"Liquid", radiator:"360mm", socketSupport:["AM4","AM5"] }), createdAt:now, updatedAt:now },

    { name:"Arctic Freezer 34 eSports", brand:"ARCTIC", price:500000, category:"cooler", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ type:"Air", fanSize:"120mm", socketSupport:["AM4","AM5"] }), createdAt:now, updatedAt:now },
    { name:"Arctic Liquid Freezer II 240", brand:"ARCTIC", price:1700000, category:"cooler", imageUrl:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80", specs: JSON.stringify({ type:"Liquid", radiator:"240mm", socketSupport:["AM4","AM5"] }), createdAt:now, updatedAt:now },
    { name:"Arctic Liquid Freezer II 360", brand:"ARCTIC", price:2200000, category:"cooler", imageUrl:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80", specs: JSON.stringify({ type:"Liquid", radiator:"360mm", socketSupport:["AM4","AM5"] }), createdAt:now, updatedAt:now }


    ];

    await queryInterface.bulkInsert('Components', components);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Components', null, {});
  }
};
