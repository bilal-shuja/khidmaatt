// BuyAccessories.js
export const BUY_ACCESSORIES = {
  RAM: {
    types: [
      {
        id: 1,
        name: "DDR4 8GB",
        models: [
          { 
            id: 101, 
            name: "Corsair Vengeance LPX 8GB DDR4 3200MHz",
            options: ["RGB Lighting", "Low Profile", "Lifetime Warranty", "High Performance", "XMP Support"]
          },
          { 
            id: 102, 
            name: "Kingston HyperX Fury 8GB DDR4 3200MHz",
            options: ["Black Heat Spreader", "Plug & Play", "2-Year Warranty", "Overclockable", "Low Latency"]
          },
          { 
            id: 103, 
            name: "G.Skill Ripjaws V 8GB DDR4 3200MHz",
            options: ["High Performance", "Red Heat Spreader", "Limited Edition", "XMP Ready", "Voltage Control"]
          },
        ],
      },
      {
        id: 2,
        name: "DDR4 16GB",
        models: [
          { id: 104, name: "Corsair Vengeance LPX 16GB DDR4 3200MHz", options: ["RGB Lighting", "XMP Support", "Low Profile", "Lifetime Warranty", "High Endurance"] },
          { id: 105, name: "Kingston Fury Beast 16GB DDR4 3200MHz", options: ["Plug & Play", "Low Latency", "Overclockable", "Heat Spreader", "High Performance"] },
          { id: 106, name: "Crucial Ballistix 16GB DDR4 3600MHz", options: ["High Performance", "Red Heat Spreader", "XMP Ready", "Lifetime Warranty", "Voltage Control"] },
        ],
      },
      {
        id: 3,
        name: "DDR5 16GB",
        models: [
          { id: 107, name: "Corsair Dominator Platinum 16GB DDR5 5200MHz", options: ["RGB Lighting", "Lifetime Warranty", "XMP Ready", "High Frequency", "Low Latency"] },
          { id: 108, name: "Kingston Fury Beast 16GB DDR5 5600MHz", options: ["Plug & Play", "XMP Profile", "Overclockable", "Heat Spreader", "Voltage Control"] },
          { id: 109, name: "G.Skill Trident Z5 16GB DDR5 6000MHz", options: ["High Performance", "RGB Lighting", "XMP Ready", "Low Latency", "Premium Build"] },
        ],
      },
    ],
  },

  SSD: {
    types: [
      {
        id: 4,
        name: "SATA SSD",
        models: [
          { id: 201, name: "Samsung 870 EVO 500GB", options: ["5-Year Warranty", "Software Included", "High Reliability", "Energy Efficient", "Durable"] },
          { id: 202, name: "Crucial MX500 1TB", options: ["Data Migration Software", "5-Year Warranty", "High Performance", "Low Power", "Shock Resistant"] },
          { id: 203, name: "WD Blue 3D NAND 1TB", options: ["High Reliability", "Limited Warranty", "Energy Efficient", "Durable", "Compact Size"] },
        ],
      },
      {
        id: 5,
        name: "NVMe SSD",
        models: [
          { id: 204, name: "Samsung 980 Pro 1TB", options: ["Heat Sink Option", "5-Year Warranty", "High Speed", "Durable", "Energy Efficient"] },
          { id: 205, name: "WD Black SN850X 1TB", options: ["RGB Version Available", "Limited Warranty", "High Performance", "Fast Transfer", "Low Latency"] },
          { id: 206, name: "Kingston KC3000 1TB", options: ["High Endurance", "Plug & Play", "Overclockable", "Low Latency", "Durable Build"] },
        ],
      },
      {
        id: 6,
        name: "Portable SSD",
        models: [
          { id: 207, name: "Samsung T7 1TB", options: ["AES Encryption", "USB-C Cable Included", "Shock Resistant", "Compact", "Fast Transfer"] },
          { id: 208, name: "SanDisk Extreme 1TB", options: ["Shock Resistant", "Fast Transfer", "Durable Case", "USB-C & USB-A", "Lightweight"] },
          { id: 209, name: "Crucial X8 1TB", options: ["USB-C & USB-A", "Durable Build", "Fast Transfer", "Shock Resistant", "Lightweight"] },
        ],
      },
    ],
  },

  "Laptop Adaptor": {
    types: [
      {
        id: 7,
        name: "Dell Laptop Adaptor",
        models: [
          { id: 301, name: "Dell 65W Original Charger", options: ["Fast Charging", "Compact Design", "Overheat Protection", "Long Cable", "Lightweight"] },
          { id: 302, name: "Dell 90W Slim Charger", options: ["Slim Design", "High Efficiency", "Overvoltage Protection", "Lightweight", "Durable"] },
          { id: 303, name: "Dell 130W USB-C Charger", options: ["USB-C PD", "Fast Charging", "Compact", "Durable", "Overcurrent Protection"] },
        ],
      },
      {
        id: 8,
        name: "HP Laptop Adaptor",
        models: [
          { id: 304, name: "HP 65W Smart AC Adapter", options: ["Smart Chip", "Compact Size", "Fast Charging", "Durable", "Overvoltage Protection"] },
          { id: 305, name: "HP 90W Slim Adapter", options: ["Slim Design", "Durable Cable", "High Efficiency", "Lightweight", "Overheat Protection"] },
          { id: 306, name: "HP 120W USB-C Adapter", options: ["USB-C PD", "Fast Charge", "Compact Design", "Durable", "Overcurrent Protection"] },
        ],
      },
      {
        id: 9,
        name: "Lenovo Laptop Adaptor",
        models: [
          { id: 307, name: "Lenovo 65W Round Pin Adapter", options: ["Round Pin", "Compact", "Fast Charging", "Durable", "Overvoltage Protection"] },
          { id: 308, name: "Lenovo 90W Slim Tip Adapter", options: ["Slim Tip", "Fast Charging", "High Efficiency", "Compact", "Lightweight"] },
          { id: 309, name: "Lenovo 135W USB-C Adapter", options: ["USB-C PD", "High Efficiency", "Fast Charging", "Durable", "Overcurrent Protection"] },
        ],
      },
    ],
  },
};

