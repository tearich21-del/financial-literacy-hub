import React, { useState, useEffect, useMemo } from 'react';

// ==========================================
// DATA SETS (Cities, Housing, Careers, Vehicles, Education)
// ==========================================

const CANADIAN_CITIES = [
  "St. John's", "Charlottetown", "Halifax", "Fredericton", "Montreal", "Quebec City",
  "Toronto", "Ottawa", "Ontario (General)", "Winnipeg", "Regina", "Saskatoon",
  "Calgary", "Edmonton", "Vancouver", "Victoria", "Whitehorse", "Yellowknife", "Iqaluit"
];

const HOME_MARKET_DATA = {
  "St. John's": { rent: 999, propertyTax: 180, utilities: 215, transportation: 90, groceries: 350, miscellaneous: 846, totalMonthly: 2500 },
  "Charlottetown": { rent: 1600, propertyTax: 280, utilities: 280, transportation: 90, groceries: 350, miscellaneous: 815, totalMonthly: 3135 },
  "Halifax": { rent: 1650, propertyTax: 300, utilities: 200, transportation: 80, groceries: 400, miscellaneous: 870, totalMonthly: 3200 },
  "Fredericton": { rent: 1521, propertyTax: 250, utilities: 250, transportation: 90, groceries: 350, miscellaneous: 789, totalMonthly: 3000 },
  "Montreal": { rent: 1700, propertyTax: 350, utilities: 110, transportation: 100, groceries: 450, miscellaneous: 915, totalMonthly: 3275 },
  "Quebec City": { rent: 1400, propertyTax: 300, utilities: 100, transportation: 90, groceries: 400, miscellaneous: 800, totalMonthly: 3090 },
  "Toronto": { rent: 2300, propertyTax: 500, utilities: 150, transportation: 156, groceries: 400, miscellaneous: 194, totalMonthly: 3200 },
  "Ottawa": { rent: 1900, propertyTax: 400, utilities: 175, transportation: 125, groceries: 375, miscellaneous: 925, totalMonthly: 3500 },
  "Ontario (General)": { rent: 1800, propertyTax: 350, utilities: 150, transportation: 120, groceries: 380, miscellaneous: 500, totalMonthly: 3300 },
  "Winnipeg": { rent: 1100, propertyTax: 200, utilities: 175, transportation: 100, groceries: 350, miscellaneous: 875, totalMonthly: 2600 },
  "Regina": { rent: 1150, propertyTax: 210, utilities: 160, transportation: 90, groceries: 360, miscellaneous: 890, totalMonthly: 2860 },
  "Saskatoon": { rent: 1200, propertyTax: 220, utilities: 175, transportation: 85, groceries: 519, miscellaneous: 821, totalMonthly: 2800 },
  "Calgary": { rent: 1600, propertyTax: 300, utilities: 150, transportation: 112, groceries: 400, miscellaneous: 238, totalMonthly: 2500 },
  "Edmonton": { rent: 1250, propertyTax: 250, utilities: 175, transportation: 100, groceries: 350, miscellaneous: 925, totalMonthly: 2800 },
  "Vancouver": { rent: 2500, propertyTax: 600, utilities: 100, transportation: 150, groceries: 450, miscellaneous: 100, totalMonthly: 3300 },
  "Victoria": { rent: 2100, propertyTax: 450, utilities: 90, transportation: 100, groceries: 420, miscellaneous: 150, totalMonthly: 3310 },
  "Whitehorse": { rent: 1900, propertyTax: 350, utilities: 244, transportation: 349, groceries: 601, miscellaneous: 980, totalMonthly: 4074 },
  "Yellowknife": { rent: 1437, propertyTax: 280, utilities: 350, transportation: 400, groceries: 650, miscellaneous: 1003, totalMonthly: 3840 },
  "Iqaluit": { rent: 1688, propertyTax: 300, utilities: 400, transportation: 350, groceries: 800, miscellaneous: 1126, totalMonthly: 4364 },
  "New York City": { rent: 3500, propertyTax: 800, utilities: 150, transportation: 127, groceries: 450, miscellaneous: 773, totalMonthly: 5000 },
  "Boston": { rent: 3246, propertyTax: 700, utilities: 200, transportation: 90, groceries: 400, miscellaneous: 564, totalMonthly: 4500 },
  "Philadelphia": { rent: 1750, propertyTax: 380, utilities: 170, transportation: 96, groceries: 400, miscellaneous: 884, totalMonthly: 3300 },
  "Washington D.C.": { rent: 1960, propertyTax: 400, utilities: 180, transportation: 100, groceries: 520, miscellaneous: 1060, totalMonthly: 3800 },
  "Atlanta": { rent: 1618, propertyTax: 330, utilities: 356, transportation: 100, groceries: 662, miscellaneous: 1647, totalMonthly: 4383 },
  "Charlotte": { rent: 1500, propertyTax: 300, utilities: 145, transportation: 80, groceries: 350, miscellaneous: 1784, totalMonthly: 3859 },
  "Miami": { rent: 2250, propertyTax: 420, utilities: 180, transportation: 120, groceries: 400, miscellaneous: 850, totalMonthly: 3800 },
  "Houston": { rent: 1450, propertyTax: 280, utilities: 170, transportation: 90, groceries: 350, miscellaneous: 740, totalMonthly: 2800 },
  "Dallas": { rent: 1500, propertyTax: 300, utilities: 150, transportation: 80, groceries: 350, miscellaneous: 920, totalMonthly: 3000 },
  "New Orleans": { rent: 1200, propertyTax: 250, utilities: 160, transportation: 70, groceries: 380, miscellaneous: 840, totalMonthly: 2900 },
  "Nashville": { rent: 1600, propertyTax: 300, utilities: 150, transportation: 90, groceries: 370, miscellaneous: 890, totalMonthly: 3400 },
  "Chicago": { rent: 2100, propertyTax: 450, utilities: 165, transportation: 75, groceries: 400, miscellaneous: 1260, totalMonthly: 4000 },
  "Minneapolis": { rent: 1390, propertyTax: 280, utilities: 170, transportation: 90, groceries: 370, miscellaneous: 780, totalMonthly: 2800 },
  "Detroit": { rent: 1097, propertyTax: 220, utilities: 250, transportation: 80, groceries: 300, miscellaneous: 1273, totalMonthly: 3000 },
  "Kansas City (MO)": { rent: 1300, propertyTax: 260, utilities: 150, transportation: 80, groceries: 360, miscellaneous: 750, totalMonthly: 2900 },
  "Cleveland": { rent: 1100, propertyTax: 230, utilities: 140, transportation: 70, groceries: 320, miscellaneous: 700, totalMonthly: 2560 },
  "San Francisco": { rent: 3000, propertyTax: 700, utilities: 120, transportation: 90, groceries: 400, miscellaneous: 390, totalMonthly: 4000 },
  "Los Angeles": { rent: 2600, propertyTax: 500, utilities: 175, transportation: 110, groceries: 400, miscellaneous: 915, totalMonthly: 4200 },
  "Seattle": { rent: 2250, propertyTax: 480, utilities: 170, transportation: 99, groceries: 450, miscellaneous: 1031, totalMonthly: 4000 },
  "Denver": { rent: 2127, propertyTax: 430, utilities: 191, transportation: 88, groceries: 400, miscellaneous: 194, totalMonthly: 3000 },
  "Phoenix": { rent: 1600, propertyTax: 320, utilities: 370, transportation: 300, groceries: 400, miscellaneous: 330, totalMonthly: 3000 },
  "Portland (OR)": { rent: 1700, propertyTax: 350, utilities: 120, transportation: 85, groceries: 400, miscellaneous: 800, totalMonthly: 3455 },
  "Las Vegas": { rent: 1500, propertyTax: 280, utilities: 180, transportation: 90, groceries: 380, miscellaneous: 800, totalMonthly: 3230 },
};

const MOCK_HOUSING_MARKET_DATA = {
  "St. John's": { buy: { "Condo": { "1": 180000, "2": 240000, "3+": 310000 }, "Townhouse": { "1": 210000, "2": 290000, "3+": 380000 }, "Detached House": { "1": 260000, "2": 350000, "3+": 460000 } }, rent: { "1": 999, "2": 1300, "3+": 1700 } },
  "Charlottetown": { buy: { "Condo": { "1": 250000, "2": 330000, "3+": 430000 }, "Townhouse": { "1": 290000, "2": 390000, "3+": 520000 }, "Detached House": { "1": 350000, "2": 470000, "3+": 620000 } }, rent: { "1": 1600, "2": 2000, "3+": 2600 } },
  "Halifax": { buy: { "Condo": { "1": 300000, "2": 400000, "3+": 550000 }, "Townhouse": { "1": 350000, "2": 480000, "3+": 650000 }, "Detached House": { "1": 450000, "2": 600000, "3+": 800000 } }, rent: { "1": 1650, "2": 2100, "3+": 2700 } },
  "Fredericton": { buy: { "Condo": { "1": 200000, "2": 270000, "3+": 350000 }, "Townhouse": { "1": 250000, "2": 330000, "3+": 450000 }, "Detached House": { "1": 300000, "2": 400000, "3+": 550000 } }, rent: { "1": 1521, "2": 1900, "3+": 2400 } },
  "Montreal": { buy: { "Condo": { "1": 350000, "2": 450000, "3+": 600000 }, "Townhouse": { "1": 400000, "2": 550000, "3+": 750000 }, "Detached House": { "1": 500000, "2": 700000, "3+": 900000 } }, rent: { "1": 1800, "2": 2400, "3+": 3000 } },
  "Quebec City": { buy: { "Condo": { "1": 300000, "2": 400000, "3+": 500000 }, "Townhouse": { "1": 350000, "2": 480000, "3+": 600000 }, "Detached House": { "1": 400000, "2": 550000, "3+": 750000 } }, rent: { "1": 1400, "2": 1800, "3+": 2300 } },
  "Toronto": { buy: { "Condo": { "1": 650000, "2": 850000, "3+": 1100000 }, "Townhouse": { "1": 700000, "2": 950000, "3+": 1300000 }, "Detached House": { "1": 900000, "2": 1200000, "3+": 1600000 } }, rent: { "1": 2500, "2": 3200, "3+": 4000 } },
  "Ottawa": { buy: { "Condo": { "1": 400000, "2": 550000, "3+": 700000 }, "Townhouse": { "1": 450000, "2": 600000, "3+": 800000 }, "Detached House": { "1": 550000, "2": 750000, "3+": 1000000 } }, rent: { "1": 1900, "2": 2500, "3+": 3200 } },
  "Ontario (General)": { buy: { "Condo": { "1": 500000, "2": 650000, "3+": 850000 }, "Townhouse": { "1": 550000, "2": 750000, "3+": 1000000 }, "Detached House": { "1": 700000, "2": 950000, "3+": 1300000 } }, rent: { "1": 2000, "2": 2600, "3+": 3200 } },
  "Winnipeg": { buy: { "Condo": { "1": 180000, "2": 250000, "3+": 320000 }, "Townhouse": { "1": 220000, "2": 300000, "3+": 400000 }, "Detached House": { "1": 280000, "2": 380000, "3+": 500000 } }, rent: { "1": 1100, "2": 1400, "3+": 1800 } },
  "Regina": { buy: { "Condo": { "1": 190000, "2": 260000, "3+": 330000 }, "Townhouse": { "1": 230000, "2": 310000, "3+": 410000 }, "Detached House": { "1": 290000, "2": 390000, "3+": 510000 } }, rent: { "1": 1150, "2": 1450, "3+": 1850 } },
  "Saskatoon": { buy: { "Condo": { "1": 200000, "2": 270000, "3+": 350000 }, "Townhouse": { "1": 240000, "2": 320000, "3+": 420000 }, "Detached House": { "1": 300000, "2": 400000, "3+": 530000 } }, rent: { "1": 1200, "2": 1500, "3+": 1900 } },
  "Calgary": { buy: { "Condo": { "1": 280000, "2": 380000, "3+": 500000 }, "Townhouse": { "1": 350000, "2": 480000, "3+": 650000 }, "Detached House": { "1": 450000, "2": 600000, "3+": 800000 } }, rent: { "1": 1600, "2": 2000, "3+": 2500 } },
  "Edmonton": { buy: { "Condo": { "1": 200000, "2": 280000, "3+": 380000 }, "Townhouse": { "1": 250000, "2": 350000, "3+": 480000 }, "Detached House": { "1": 350000, "2": 450000, "3+": 600000 } }, rent: { "1": 1250, "2": 1600, "3+": 2000 } },
  "Vancouver": { buy: { "Condo": { "1": 700000, "2": 900000, "3+": 1200000 }, "Townhouse": { "1": 800000, "2": 1100000, "3+": 1500000 }, "Detached House": { "1": 1200000, "2": 1500000, "3+": 2000000 } }, rent: { "1": 2700, "2": 3500, "3+": 4500 } },
  "Victoria": { buy: { "Condo": { "1": 500000, "2": 650000, "3+": 800000 }, "Townhouse": { "1": 550000, "2": 750000, "3+": 950000 }, "Detached House": { "1": 700000, "2": 900000, "3+": 1200000 } }, rent: { "1": 2100, "2": 2700, "3+": 3400 } },
  "Whitehorse": { buy: { "Condo": { "1": 380000, "2": 500000, "3+": 680000 }, "Townhouse": { "1": 430000, "2": 580000, "3+": 780000 }, "Detached House": { "1": 530000, "2": 700000, "3+": 950000 } }, rent: { "1": 1900, "2": 2400, "3+": 3000 } },
  "Yellowknife": { buy: { "Condo": { "1": 300000, "2": 400000, "3+": 550000 }, "Townhouse": { "1": 350000, "2": 480000, "3+": 650000 }, "Detached House": { "1": 450000, "2": 600000, "3+": 800000 } }, rent: { "1": 1437, "2": 1800, "3+": 2300 } },
  "Iqaluit": { buy: { "Condo": { "1": 350000, "2": 450000, "3+": 600000 }, "Townhouse": { "1": 400000, "2": 550000, "3+": 750000 }, "Detached House": { "1": 500000, "2": 700000, "3+": 900000 } }, rent: { "1": 1688, "2": 2200, "3+": 2800 } },
  "New York City": { buy: { "Condo": { "1": 900000, "2": 1500000, "3+": 2500000 }, "Townhouse": { "1": 1200000, "2": 2000000, "3+": 3500000 }, "Detached House": { "1": 1500000, "2": 2500000, "3+": 4000000 } }, rent: { "1": 3500, "2": 4500, "3+": 6000 } },
  "Boston": { buy: { "Condo": { "1": 600000, "2": 800000, "3+": 1100000 }, "Townhouse": { "1": 700000, "2": 950000, "3+": 1300000 }, "Detached House": { "1": 850000, "2": 1100000, "3+": 1500000 } }, rent: { "1": 3246, "2": 4100, "3+": 5200 } },
  "Philadelphia": { buy: { "Condo": { "1": 280000, "2": 380000, "3+": 500000 }, "Townhouse": { "1": 330000, "2": 450000, "3+": 600000 }, "Detached House": { "1": 400000, "2": 550000, "3+": 750000 } }, rent: { "1": 1750, "2": 2200, "3+": 2800 } },
  "Washington D.C.": { buy: { "Condo": { "1": 450000, "2": 600000, "3+": 800000 }, "Townhouse": { "1": 550000, "2": 750000, "3+": 1000000 }, "Detached House": { "1": 650000, "2": 900000, "3+": 1200000 } }, rent: { "1": 1960, "2": 2500, "3+": 3200 } },
  "Atlanta": { buy: { "Condo": { "1": 280000, "2": 380000, "3+": 500000 }, "Townhouse": { "1": 330000, "2": 450000, "3+": 600000 }, "Detached House": { "1": 400000, "2": 550000, "3+": 750000 } }, rent: { "1": 1618, "2": 2000, "3+": 2600 } },
  "Charlotte": { buy: { "Condo": { "1": 250000, "2": 340000, "3+": 450000 }, "Townhouse": { "1": 290000, "2": 390000, "3+": 520000 }, "Detached House": { "1": 350000, "2": 470000, "3+": 620000 } }, rent: { "1": 1500, "2": 1900, "3+": 2400 } },
  "Miami": { buy: { "Condo": { "1": 380000, "2": 500000, "3+": 680000 }, "Townhouse": { "1": 430000, "2": 580000, "3+": 780000 }, "Detached House": { "1": 530000, "2": 700000, "3+": 950000 } }, rent: { "1": 2250, "2": 2800, "3+": 3500 } },
  "Houston": { buy: { "Condo": { "1": 220000, "2": 300000, "3+": 400000 }, "Townhouse": { "1": 260000, "2": 350000, "3+": 480000 }, "Detached House": { "1": 350000, "2": 480000, "3+": 650000 } }, rent: { "1": 1450, "2": 1800, "3+": 2300 } },
  "Dallas": { buy: { "Condo": { "1": 250000, "2": 350000, "3+": 500000 }, "Townhouse": { "1": 300000, "2": 420000, "3+": 580000 }, "Detached House": { "1": 400000, "2": 550000, "3+": 750000 } }, rent: { "1": 1500, "2": 1900, "3+": 2400 } },
  "New Orleans": { buy: { "Condo": { "1": 200000, "2": 280000, "3+": 380000 }, "Townhouse": { "1": 250000, "2": 350000, "3+": 480000 }, "Detached House": { "1": 300000, "2": 400000, "3+": 550000 } }, rent: { "1": 1200, "2": 1600, "3+": 2100 } },
  "Nashville": { buy: { "Condo": { "1": 300000, "2": 400000, "3+": 550000 }, "Townhouse": { "1": 350000, "2": 480000, "3+": 650000 }, "Detached House": { "1": 450000, "2": 600000, "3+": 800000 } }, rent: { "1": 1600, "2": 2000, "3+": 2500 } },
  "Chicago": { buy: { "Condo": { "1": 300000, "2": 420000, "3+": 580000 }, "Townhouse": { "1": 350000, "2": 480000, "3+": 650000 }, "Detached House": { "1": 450000, "2": 600000, "3+": 800000 } }, rent: { "1": 2100, "2": 2700, "3+": 3500 } },
  "Minneapolis": { buy: { "Condo": { "1": 250000, "2": 340000, "3+": 450000 }, "Townhouse": { "1": 290000, "2": 390000, "3+": 520000 }, "Detached House": { "1": 350000, "2": 470000, "3+": 620000 } }, rent: { "1": 1390, "2": 1800, "3+": 2300 } },
  "Detroit": { buy: { "Condo": { "1": 150000, "2": 200000, "3+": 280000 }, "Townhouse": { "1": 180000, "2": 250000, "3+": 340000 }, "Detached House": { "1": 220000, "2": 300000, "3+": 400000 } }, rent: { "1": 1097, "2": 1400, "3+": 1800 } },
  "Kansas City (MO)": { buy: { "Condo": { "1": 240000, "2": 320000, "3+": 420000 }, "Townhouse": { "1": 280000, "2": 380000, "3+": 500000 }, "Detached House": { "1": 340000, "2": 460000, "3+": 600000 } }, rent: { "1": 1300, "2": 1700, "3+": 2200 } },
  "Cleveland": { buy: { "Condo": { "1": 180000, "2": 250000, "3+": 330000 }, "Townhouse": { "1": 220000, "2": 300000, "3+": 400000 }, "Detached House": { "1": 270000, "2": 360000, "3+": 480000 } }, rent: { "1": 1100, "2": 1400, "3+": 1800 } },
  "San Francisco": { buy: { "Condo": { "1": 800000, "2": 1200000, "3+": 2000000 }, "Townhouse": { "1": 1000000, "2": 1500000, "3+": 2500000 }, "Detached House": { "1": 1300000, "2": 2000000, "3+": 3000000 } }, rent: { "1": 3200, "2": 4000, "3+": 5500 } },
  "Los Angeles": { buy: { "Condo": { "1": 600000, "2": 900000, "3+": 1300000 }, "Townhouse": { "1": 700000, "2": 1000000, "3+": 1500000 }, "Detached House": { "1": 900000, "2": 1300000, "3+": 2000000 } }, rent: { "1": 2600, "2": 3400, "3+": 4200 } },
  "Seattle": { buy: { "Condo": { "1": 500000, "2": 700000, "3+": 950000 }, "Townhouse": { "1": 600000, "2": 850000, "3+": 1100000 }, "Detached House": { "1": 750000, "2": 1000000, "3+": 1300000 } }, rent: { "1": 2250, "2": 2900, "3+": 3700 } },
  "Denver": { buy: { "Condo": { "1": 380000, "2": 500000, "3+": 680000 }, "Townhouse": { "1": 430000, "2": 580000, "3+": 780000 }, "Detached House": { "1": 530000, "2": 700000, "3+": 950000 } }, rent: { "1": 2127, "2": 2700, "3+": 3400 } },
  "Phoenix": { buy: { "Condo": { "1": 300000, "2": 400000, "3+": 550000 }, "Townhouse": { "1": 350000, "2": 480000, "3+": 650000 }, "Detached House": { "1": 450000, "2": 600000, "3+": 800000 } }, rent: { "1": 1600, "2": 2000, "3+": 2500 } },
  "Portland (OR)": { buy: { "Condo": { "1": 350000, "2": 480000, "3+": 600000 }, "Townhouse": { "1": 400000, "2": 550000, "3+": 700000 }, "Detached House": { "1": 500000, "2": 650000, "3+": 850000 } }, rent: { "1": 1700, "2": 2200, "3+": 2800 } },
  "Las Vegas": { buy: { "Condo": { "1": 280000, "2": 380000, "3+": 500000 }, "Townhouse": { "1": 330000, "2": 450000, "3+": 600000 }, "Detached House": { "1": 400000, "2": 550000, "3+": 750000 } }, rent: { "1": 1500, "2": 1900, "3+": 2400 } },
};

const ORIGINAL_CAREER_DATA = {
  "Software Developer": { medianSalary: 85000, education: "Bachelor's Degree", outlook: "Excellent", description: "Designs, develops, and maintains software applications." },
  "Teacher": { medianSalary: 60000, education: "Bachelor's Degree + Certification", outlook: "Good", description: "Educates students in various subjects." },
  "Nurse": { medianSalary: 75000, education: "Associate's or Bachelor's Degree", outlook: "Excellent", description: "Provides patient care in healthcare settings." },
  "Financial Advisor": { medianSalary: 70000, education: "Bachelor's Degree", outlook: "Good", description: "Advises clients on financial planning and investments." },
  "Electrician": { medianSalary: 65000, education: "Apprenticeship", outlook: "Excellent", description: "Installs, maintains, and repairs electrical systems." },
  "Marketing Specialist": { medianSalary: 55000, education: "Bachelor's Degree", outlook: "Good", description: "Develops and implements marketing campaigns." },
  "Civil Engineer": { medianSalary: 80000, education: "Bachelor's Degree", outlook: "Good", description: "Designs and supervises the construction of infrastructure projects." },
  "Graphic Designer": { medianSalary: 50000, education: "Associate's or Bachelor's Degree", outlook: "Average", description: "Creates visual concepts using computer software or by hand." },
  "Data Scientist": { medianSalary: 110000, education: "Master's or PhD", outlook: "Excellent", description: "Analyzes complex data to extract insights and inform decisions." },
  "Chef": { medianSalary: 45000, education: "Culinary Arts Degree or Apprenticeship", outlook: "Average", description: "Manages kitchen operations and prepares meals." },
  "Musician": { medianSalary: 45000, education: "Bachelor's Degree/Diploma", outlook: "Average", description: "Performs music or teaches musical instruments/theory." },
  "Music Teacher": { medianSalary: 48000, education: "Bachelor's Degree + Certification", outlook: "Good", description: "Educates students in music theory, instruments, and performance." },
  "Actor": { medianSalary: 40000, education: "Diploma/Bachelor's Degree", outlook: "Below Average", description: "Performs roles in theatrical, film, or television productions." },
  "Film Director": { medianSalary: 70000, education: "Bachelor's/Master's Degree", outlook: "Good", description: "Oversees the creative and artistic aspects of film or television production." },
  "Film Producer": { medianSalary: 75000, education: "Bachelor's/Master's Degree", outlook: "Good", description: "Manages the financial and organizational aspects of film or television production." },
  "Screenwriter": { medianSalary: 55000, education: "Bachelor's Degree", outlook: "Average", description: "Writes scripts and screenplays for films, television shows, or video games." },
  "Animator": { medianSalary: 65000, education: "Diploma/Bachelor's Degree", outlook: "Good", description: "Creates animated images and sequences for various media." },
  "Photographer": { medianSalary: 40000, education: "Diploma/Self-Taught", outlook: "Below Average", description: "Captures and processes images for commercial, artistic, or journalistic purposes." },
  "Sound Engineer": { medianSalary: 58000, education: "Diploma/Bachelor's Degree", outlook: "Average", description: "Manages audio equipment for recording, live events, broadcasts, or film." },
  "Costume Designer": { medianSalary: 48000, education: "Diploma/Bachelor's Degree", outlook: "Average", description: "Designs and creates costumes for theatrical, film, or television productions." },
  "Stage Manager": { medianSalary: 50000, education: "Diploma/Bachelor's Degree", outlook: "Average", description: "Oversees the backstage operations and logistics of a live performance." },
  "Art Curator": { medianSalary: 60000, education: "Master's Degree", outlook: "Average", description: "Manages and interprets art collections for museums, galleries, or private clients." },
  "Dancer": { medianSalary: 38000, education: "Diploma/Bachelor's Degree", outlook: "Below Average", description: "Performs dance routines in various styles for entertainment or artistic expression." },
  "Choreographer": { medianSalary: 42000, education: "Diploma/Bachelor's Degree", outlook: "Average", description: "Creates and arranges dance movements for performances." },
  "Broadcast Technician": { medianSalary: 52000, education: "Diploma/Apprenticeship", outlook: "Average", description: "Installs, operates, and maintains electronic equipment used in radio and television broadcasting." }
};

const USER_PROVIDED_CAREER_STRING = `Musician$45,000.00Music Teacher$48,000.00Actor$40,000.00Film Director$70,000.00Film Producer$75,000.00Screenwriter$55,000.00Animator$65,000.00Photographer$40,000.00Sound Engineer$58,000.00Costume Designer$48,000.00Stage Manager$50,000.00Art Curator$60,000.00Dancer$38,000.00Choreographer$42,000.00Broadcast Technician$52,000.00Software Developer$77,588.00Registered Nurse$85,000.00Teacher$75,000.00Electrician$68,000.00Accountant$70,000.00Marketing Manager$91,580.00Police Officer$85,000.00Construction Manager$95,000.00Financial Analyst$80,000.00Graphic Designer$60,000.00Social Worker$72,000.00Civil Engineer$90,000.00Chef$55,000.00Real Estate Agent$85,000.00Paralegal$65,000.00Physiotherapist$88,000.00Data Analyst$78,000.00Cybersecurity Specialist$95,000.00Retail Store Manager$58,000.00Journalist$62,000.00Veterinarian$100,000.00Automotive Technician$65,000.00HR Manager$77,874.00Pharmacist$110,000.00Air Traffic Controller$120,000.00Electrician$65,000.00Plumber$60,000.00Carpenter$58,000.00HVAC Technician$62,000.00Automotive Service Technician$55,000.00Registered Nurse$70,000.00Graphic Designer$48,000.00Web Developer$68,000.00Paralegal$47,000.00Early Childhood Educator$42,000.00Software Engineer$85,000.00Accountant$70,000.00Marketing Manager$90,000.00Mechanical Engineer$80,000.00Psychologist$75,000.00YouTuber$45,000.00Gamer (Professional)$50,000.00Social Media Influencer$48,000.00Podcast Host$46,000.00App Developer$70,000.00Digital Marketer$65,000.00Content Creator$55,000.00E-commerce Entrepreneur$50,000.00UX/UI Designer$60,000.00Virtual Reality Developer$72,000.00`;

const parseUserCareers = (careerString, existingCareers) => {
  const newCareersData = {};
  const careerRegex = /([A-Za-z\s\-\/\(\)]+)\$(\d{1,3}(?:,\d{3})*\.\d{2})(?=[A-Za-z\s\-\/\(\)]|$)/g;
  let match;
  while ((match = careerRegex.exec(careerString)) !== null) {
    const careerName = match[1].trim();
    const medianSalary = parseFloat(match[2].replace(/,/g, ''));
    const existing = existingCareers[careerName];
    newCareersData[careerName] = {
      medianSalary,
      education: existing ? existing.education : "Varies / Post-Secondary",
      outlook: existing ? existing.outlook : "Average / Good",
      description: existing ? existing.description : "Career path included in the WealthQuest simulator."
    };
  }
  return newCareersData;
};

const CAREER_DATA = parseUserCareers(USER_PROVIDED_CAREER_STRING, ORIGINAL_CAREER_DATA);

const VEHICLE_DATA = {
  "Compact Sedan (e.g., Honda Civic)": { purchasePrice: 25000, fuelEfficiency: 7.5, maintenanceCost: 50, insuranceCost: 100, depreciation: 200, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/38BDF8/0F172A?text=Honda+Civic" },
  "Mid-size SUV (e.g., Toyota RAV4)": { purchasePrice: 35000, fuelEfficiency: 10.0, maintenanceCost: 70, insuranceCost: 120, depreciation: 250, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/34D399/0F172A?text=Toyota+RAV4" },
  "Electric Vehicle (e.g., Tesla Model 3)": { purchasePrice: 45000, fuelEfficiency: 0, maintenanceCost: 40, insuranceCost: 130, depreciation: 300, fuelType: 'Electric', imageUrl: "https://placehold.co/300x200/818CF8/FFF?text=Tesla+Model+3" },
  "Hybrid Car (e.g., Toyota Prius)": { purchasePrice: 30000, fuelEfficiency: 5.0, maintenanceCost: 60, insuranceCost: 110, depreciation: 220, fuelType: 'Hybrid', imageUrl: "https://placehold.co/300x200/4ADE80/0F172A?text=Toyota+Prius" },
  "Motorcycle (e.g., Harley-Davidson)": { purchasePrice: 10000, fuelEfficiency: 4.0, maintenanceCost: 30, insuranceCost: 80, depreciation: 100, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/FB7185/FFF?text=Motorcycle" },
  "Luxury Sedan (e.g., Mercedes-Benz C-Class)": { purchasePrice: 55000, fuelEfficiency: 9.0, maintenanceCost: 120, insuranceCost: 180, depreciation: 400, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/C084FC/FFF?text=Mercedes+C-Class" },
  "Sports Car (e.g., Chevrolet Corvette)": { purchasePrice: 80000, fuelEfficiency: 12.0, maintenanceCost: 200, insuranceCost: 300, depreciation: 600, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/FBBF24/0F172A?text=Chevy+Corvette" },
  "Full-size Pickup (e.g., Ford F-150)": { purchasePrice: 60000, fuelEfficiency: 13.0, maintenanceCost: 100, insuranceCost: 150, depreciation: 450, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/60A5FA/FFF?text=Ford+F-150" },
  "Minivan (e.g., Chrysler Pacifica)": { purchasePrice: 40000, fuelEfficiency: 11.0, maintenanceCost: 80, insuranceCost: 130, depreciation: 300, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/94A3B8/FFF?text=Chrysler+Pacifica" },
  "Compact Crossover (e.g., Nissan Rogue)": { purchasePrice: 30000, fuelEfficiency: 8.5, maintenanceCost: 60, insuranceCost: 110, depreciation: 220, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/F472B6/FFF?text=Nissan+Rogue" },
  "Performance Sedan (e.g., BMW M3)": { purchasePrice: 75000, fuelEfficiency: 11.5, maintenanceCost: 180, insuranceCost: 250, depreciation: 550, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/F87171/FFF?text=BMW+M3" },
  "Electric SUV (e.g., Hyundai Ioniq 5)": { purchasePrice: 50000, fuelEfficiency: 0, maintenanceCost: 50, insuranceCost: 140, depreciation: 350, fuelType: 'Electric', imageUrl: "https://placehold.co/300x200/A78BFA/FFF?text=Hyundai+Ioniq+5" },
  "Luxury SUV (e.g., Lexus RX)": { purchasePrice: 70000, fuelEfficiency: 10.5, maintenanceCost: 150, insuranceCost: 200, depreciation: 500, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/334155/FFF?text=Lexus+RX" },
  "Premium Sedan (e.g., Acura TLX)": { purchasePrice: 45000, fuelEfficiency: 8.0, maintenanceCost: 90, insuranceCost: 140, depreciation: 320, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/3B82F6/FFF?text=Acura+TLX" },
  "Large SUV (e.g., Cadillac Escalade)": { purchasePrice: 90000, fuelEfficiency: 15.0, maintenanceCost: 200, insuranceCost: 280, depreciation: 700, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/6366F1/FFF?text=Cadillac+Escalade" },
  "Compact Hatchback (e.g., Volkswagen Golf)": { purchasePrice: 28000, fuelEfficiency: 7.0, maintenanceCost: 45, insuranceCost: 95, depreciation: 180, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/475569/FFF?text=VW+Golf" },
  "Off-road SUV (e.g., Jeep Wrangler)": { purchasePrice: 50000, fuelEfficiency: 14.0, maintenanceCost: 110, insuranceCost: 160, depreciation: 380, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/D97706/FFF?text=Jeep+Wrangler" },
  "Luxury Electric Sedan (e.g., Porsche Taycan)": { purchasePrice: 100000, fuelEfficiency: 0, maintenanceCost: 100, insuranceCost: 350, depreciation: 800, fuelType: 'Electric', imageUrl: "https://placehold.co/300x200/1E1B4B/FFF?text=Porsche+Taycan" },
};

const HOUSING_TYPES = {
  "Apartment": { purchasePriceFactor: 0.6, maintenanceFactor: 0.05, insuranceFactor: 0.001, propertyTaxFactor: 0.005 },
  "Condo": { purchasePriceFactor: 0.7, maintenanceFactor: 0.06, insuranceFactor: 0.0012, propertyTaxFactor: 0.006 },
  "Townhouse": { purchasePriceFactor: 0.8, maintenanceFactor: 0.07, insuranceFactor: 0.0015, propertyTaxFactor: 0.007 },
  "Detached House": { purchasePriceFactor: 1.0, maintenanceFactor: 0.08, insuranceFactor: 0.002, propertyTaxFactor: 0.008 }
};

const INVESTMENT_TYPES = {
  "Stocks": { averageReturn: 0.08, risk: "High", liquidity: "High" },
  "Bonds": { averageReturn: 0.03, risk: "Low", liquidity: "High" },
  "Real Estate": { averageReturn: 0.06, risk: "Medium", liquidity: "Low" },
  "Mutual Funds": { averageReturn: 0.07, risk: "Medium", liquidity: "Medium" }
};

const REGISTERED_ACCOUNTS = {
  "TFSA": {
    fullName: "Tax-Free Savings Account",
    emoji: "🟢",
    bestFor: "Any goal (phone, car, emergency, retirement)",
    taxRule: "Money grows 100% tax-free—and you pay $0 tax when you take it out!",
    tabLink: "budget",
    tabLabel: "Flexible for Your Budget"
  },
  "FHSA": {
    fullName: "First Home Savings Account",
    emoji: "🏠",
    bestFor: "Saving for your very first home",
    taxRule: "Contributions can lower your income tax AND withdrawals for a first home are tax-free.",
    tabLink: "housing",
    tabLabel: "Connected to Housing Tab"
  },
  "RRSP": {
    fullName: "Registered Retirement Savings Plan",
    emoji: "🏖️",
    bestFor: "Long-term retirement savings",
    taxRule: "Lowers your taxable income today; you pay tax later when you withdraw in retirement.",
    tabLink: "career",
    tabLabel: "Reduces Tax on Career Income"
  },
  "RESP": {
    fullName: "Registered Education Savings Plan",
    emoji: "🎓",
    bestFor: "College, university, or trades school",
    taxRule: "The Canadian government can add matching grant money (CESG) to help your savings grow!",
    tabLink: "education",
    tabLabel: "Connected to Education Tab"
  },
  "Non-Registered": {
    fullName: "Regular (Taxable) Account",
    emoji: "💼",
    bestFor: "Extra investing after registered room is full",
    taxRule: "No yearly contribution limits, but investment gains are taxed.",
    tabLink: "budget",
    tabLabel: "No Contribution Cap"
  }
};

const CONTRIBUTION_SCHEDULES = {
  "Weekly": { periodsPerYear: 52, label: "per week" },
  "Bi-Weekly": { periodsPerYear: 26, label: "every 2 weeks" },
  "Monthly": { periodsPerYear: 12, label: "per month" },
  "Yearly": { periodsPerYear: 1, label: "per year" }
};

const INVESTOR_PROFILES = {
  cautious: {
    id: 'cautious',
    emoji: '🛡️',
    title: 'Cautious Saver',
    badge: 'Low Risk • Steady',
    color: 'from-emerald-50 to-teal-50 border-emerald-300',
    activeRing: 'ring-4 ring-emerald-400',
    recommendedInvestment: 'Bonds',
    recommendedMonthly: 150,
    summary: 'You like safety, predictability, and keeping your money protected from sudden drops.',
    selTip: 'Playing it safe is smart when you want peace of mind! Just remember to watch out for inflation over very long timelines.'
  },
  balanced: {
    id: 'balanced',
    emoji: '⚖️',
    title: 'Balanced Builder',
    badge: 'Medium Risk • Mix',
    color: 'from-indigo-50 to-violet-50 border-indigo-300',
    activeRing: 'ring-4 ring-indigo-400',
    recommendedInvestment: 'Mutual Funds',
    recommendedMonthly: 250,
    summary: 'You like a healthy mix of growth and safety so your money grows steadily without huge stress.',
    selTip: 'Balance is a superpower—you can adjust your mix as your goals and confidence grow!'
  },
  bold: {
    id: 'bold',
    emoji: '🚀',
    title: 'Bold Investor',
    badge: 'High Risk • Growth',
    color: 'from-orange-50 to-amber-50 border-orange-300',
    activeRing: 'ring-4 ring-orange-400',
    recommendedInvestment: 'Stocks',
    recommendedMonthly: 400,
    summary: 'You are comfortable with ups and downs because you are focused on long-term growth.',
    selTip: 'Long-term thinking takes patience! Stay calm when markets dip and avoid chasing hype from friends or social media.'
  }
};

const PROFILE_QUESTIONS = [
  {
    id: 'q1',
    text: '1. If you got $100 for your birthday, what would you do first?',
    options: [
      { score: 1, label: 'Put most of it safely in a savings jar or bank account' },
      { score: 2, label: 'Save half and spend/invest the other half' },
      { score: 3, label: 'Invest most of it to try to grow it bigger over time' },
    ]
  },
  {
    id: 'q2',
    text: '2. If your investment dropped by 10% in one month, how would you react?',
    options: [
      { score: 1, label: 'Sell right away so I do not lose any more' },
      { score: 2, label: 'Wait calmly and check back in a few months' },
      { score: 3, label: 'See it as a chance to invest more while prices are lower' },
    ]
  },
  {
    id: 'q3',
    text: '3. When will you need most of the money you are saving?',
    options: [
      { score: 1, label: 'Soon (within 1–3 years)' },
      { score: 2, label: 'Medium term (4–8 years)' },
      { score: 3, label: 'Long term (10+ years)' },
    ]
  }
];

const EDUCATION_PATHWAYS_DATA = {
  "University": {
    "Undergraduate Degrees": {
      "Bachelor of Arts (General)": { cost: 30000, time: 4, careers: ["Teacher", "Marketing Manager", "Social Worker"], prerequisite: "High School Diploma" },
      "Bachelor of Science (General)": { cost: 35000, time: 4, careers: ["Data Analyst", "Cybersecurity Specialist"], prerequisite: "High School Diploma" },
      "Bachelor of Engineering (Civil)": { cost: 45000, time: 4, careers: ["Civil Engineer"], prerequisite: "High School Diploma" },
      "Bachelor of Engineering (Mechanical)": { cost: 45000, time: 4, careers: ["Mechanical Engineer"], prerequisite: "High School Diploma" },
      "Bachelor of Engineering (Electrical)": { cost: 45000, time: 4, careers: ["Electrician"], prerequisite: "High School Diploma" },
      "Bachelor of Engineering (Computer)": { cost: 45000, time: 4, careers: ["Software Developer", "Software Engineer"], prerequisite: "High School Diploma" },
      "Bachelor of Business Administration (BBA)": { cost: 38000, time: 4, careers: ["Financial Analyst", "Marketing Manager"], prerequisite: "High School Diploma" },
      "Bachelor of Commerce (BComm) - Accounting": { cost: 38000, time: 4, careers: ["Accountant"], prerequisite: "High School Diploma" },
      "Bachelor of Computer Science (BCS)": { cost: 40000, time: 4, careers: ["Software Developer", "Data Analyst", "Cybersecurity Specialist", "App Developer", "Web Developer"], prerequisite: "High School Diploma" },
      "Bachelor of Nursing (BN/BScN)": { cost: 42000, time: 4, careers: ["Registered Nurse"], prerequisite: "High School Diploma" },
      "Bachelor of Education (BEd)": { cost: 30000, time: 2, careers: ["Teacher"], prerequisite: "Bachelor's Degree" },
      "Bachelor of Journalism (BJ)": { cost: 32000, time: 4, careers: ["Journalist", "Content Creator"], prerequisite: "High School Diploma" },
      "Bachelor of Psychology": { cost: 30000, time: 4, careers: ["Psychologist"], prerequisite: "High School Diploma" },
      "Bachelor of Fine Arts (BFA) - Film Production": { cost: 38000, time: 4, careers: ["Film Director", "Film Producer", "Screenwriter", "Animator"], prerequisite: "High School Diploma" },
      "Bachelor of Fine Arts (BFA) - Graphic Design": { cost: 35000, time: 4, careers: ["Graphic Designer"], prerequisite: "High School Diploma" },
      "Bachelor of Music (BMus)": { cost: 30000, time: 4, careers: ["Musician", "Music Teacher"], prerequisite: "High School Diploma" },
      "Bachelor of Social Work (BSW)": { cost: 30000, time: 4, careers: ["Social Worker"], prerequisite: "High School Diploma" },
      "Bachelor of Kinesiology (BKin)": { cost: 32000, time: 4, careers: ["Physiotherapist"], prerequisite: "High School Diploma" },
      "Bachelor of Pharmacy": { cost: 50000, time: 4, careers: ["Pharmacist"], prerequisite: "High School Diploma" },
      "Bachelor of Veterinary Medicine": { cost: 60000, time: 5, careers: ["Veterinarian"], prerequisite: "High School Diploma" },
      "Bachelor of Human Resources Management": { cost: 35000, time: 4, careers: ["HR Manager"], prerequisite: "High School Diploma" }
    },
    "Postgraduate Degrees": {
      "Master of Arts (MA)": { cost: 25000, time: 2, careers: ["Art Curator"], prerequisite: "Bachelor's Degree" },
      "Master of Science (MSc)": { cost: 28000, time: 2, careers: ["Data Analyst", "Cybersecurity Specialist"], prerequisite: "Bachelor's Degree" },
      "Master of Business Administration (MBA)": { cost: 50000, time: 2, careers: ["Marketing Manager"], prerequisite: "Bachelor's Degree + Work Exp" },
      "Master of Engineering (MEng)": { cost: 30000, time: 1.5, careers: ["Civil Engineer", "Mechanical Engineer"], prerequisite: "Bachelor's Degree in Eng." },
      "Master of Social Work (MSW)": { cost: 20000, time: 2, careers: ["Social Worker"], prerequisite: "Bachelor's Degree" },
      "Master of Nursing (MN/MScN)": { cost: 25000, time: 2, careers: ["Registered Nurse"], prerequisite: "Bachelor's Degree in Nursing" },
      "Doctorate (Ph.D.) - Sciences": { cost: 35000, time: 5, careers: ["Psychologist"], prerequisite: "Master's Degree" },
      "Doctor of Pharmacy (PharmD)": { cost: 55000, time: 4, careers: ["Pharmacist"], prerequisite: "Bachelor's Degree" },
      "Master of Fine Arts (MFA) - Film Studies": { cost: 30000, time: 2, careers: ["Film Director", "Film Producer", "Screenwriter"], prerequisite: "Bachelor's Degree" }
    }
  },
  "College": {
    "Diploma Programs": {
      "Accounting Diploma": { cost: 12000, time: 2, careers: ["Accountant"], prerequisite: "High School Diploma" },
      "Computer Programming Diploma": { cost: 17000, time: 2, careers: ["Web Developer", "App Developer"], prerequisite: "High School Diploma" },
      "Computer Systems Technician Diploma": { cost: 16000, time: 2, careers: ["Cybersecurity Specialist"], prerequisite: "High School Diploma" },
      "Early Childhood Education (ECE) Diploma": { cost: 13000, time: 2, careers: ["Early Childhood Educator"], prerequisite: "High School Diploma" },
      "Film Production Diploma": { cost: 18000, time: 2, careers: ["Film Director", "Film Producer", "Sound Engineer"], prerequisite: "High School Diploma" },
      "Graphic Design Diploma": { cost: 15000, time: 2, careers: ["Graphic Designer"], prerequisite: "High School Diploma" },
      "Interactive Media Design Diploma": { cost: 17000, time: 2, careers: ["UX/UI Designer", "Virtual Reality Developer"], prerequisite: "High School Diploma" },
      "Paralegal Diploma": { cost: 16000, time: 2, careers: ["Paralegal"], prerequisite: "High School Diploma" },
      "Police Foundations Diploma": { cost: 13000, time: 2, careers: ["Police Officer"], prerequisite: "High School Diploma" },
      "Practical Nursing Diploma": { cost: 18000, time: 2, careers: ["Registered Nurse"], prerequisite: "High School Diploma" },
      "Digital Marketing Diploma": { cost: 13000, time: 1, careers: ["Digital Marketer"], prerequisite: "High School Diploma" }
    }
  },
  "Apprenticeship": {
    "Trades": {
      "Automotive Service Technician": { cost: 7000, time: 4, careers: ["Automotive Service Technician"], prerequisite: "High School Diploma" },
      "Carpenter Apprenticeship": { cost: 6000, time: 4, careers: ["Carpenter"], prerequisite: "High School Diploma" },
      "Construction Electrician Apprenticeship": { cost: 7000, time: 5, careers: ["Electrician"], prerequisite: "High School Diploma" },
      "Cook Apprenticeship": { cost: 3500, time: 3, careers: ["Chef"], prerequisite: "High School Diploma" },
      "Plumber Apprenticeship": { cost: 6500, time: 5, careers: ["Plumber"], prerequisite: "High School Diploma" },
      "Refrigeration and Air Conditioning Mechanic": { cost: 7000, time: 5, careers: ["HVAC Technician"], prerequisite: "High School Diploma" },
      "Broadcast Technician Apprenticeship": { cost: 5000, time: 3, careers: ["Broadcast Technician"], prerequisite: "High School Diploma" }
    }
  }
};

const VACATION_COSTS_BY_REGION = {
  "Ontario": { currency: "CAD", transportation: 300, accommodation: 800, foodDining: 400, activitiesEntertainment: 300, travelNecessities: 50 },
  "Canada (Other Provinces)": { currency: "CAD", transportation: 400, accommodation: 900, foodDining: 450, activitiesEntertainment: 350, travelNecessities: 70 },
  "United States": { currency: "USD", transportation: 600, accommodation: 1000, foodDining: 500, activitiesEntertainment: 400, travelNecessities: 100 },
  "Caribbean Countries": { currency: "USD", transportation: 800, accommodation: 1200, foodDining: 600, activitiesEntertainment: 400, travelNecessities: 150 },
  "Central America": { currency: "CRC", transportation: 700, accommodation: 700, foodDining: 400, activitiesEntertainment: 300, travelNecessities: 100 },
  "South America": { currency: "BRL", transportation: 900, accommodation: 800, foodDining: 500, activitiesEntertainment: 400, travelNecessities: 120 },
  "Europe": { currency: "EUR", transportation: 1000, accommodation: 1100, foodDining: 600, activitiesEntertainment: 500, travelNecessities: 150 },
  "Asia": { currency: "JPY", transportation: 1200, accommodation: 900, foodDining: 550, activitiesEntertainment: 450, travelNecessities: 200 },
  "Middle East Nations": { currency: "AED", transportation: 1100, accommodation: 1300, foodDining: 700, activitiesEntertainment: 600, travelNecessities: 250 },
  "African Nations": { currency: "ZAR", transportation: 1300, accommodation: 1000, foodDining: 500, activitiesEntertainment: 700, travelNecessities: 250 },
};

const FALLBACK_FX_FROM_CAD = {
  CAD: 1.0, USD: 0.72, EUR: 0.67, GBP: 0.57, JPY: 110.5, MXN: 14.5, CRC: 365.0, BRL: 4.15, AED: 2.65, ZAR: 13.1,
};

const TAX_RATES_BY_REGION = {
  "Toronto": 0.28, "Vancouver": 0.27, "Montreal": 0.33, "Quebec City": 0.32, "Calgary": 0.23, "Edmonton": 0.23,
  "Winnipeg": 0.28, "Halifax": 0.30, "Fredericton": 0.28, "St. John's": 0.30, "Charlottetown": 0.28,
  "Saskatoon": 0.27, "Regina": 0.27, "Victoria": 0.27, "Whitehorse": 0.23, "Yellowknife": 0.23, "Iqaluit": 0.23,
  "Ottawa": 0.28, "Ontario (General)": 0.28,
  "New York City": 0.33, "San Francisco": 0.30, "Dallas": 0.22, "Los Angeles": 0.30, "Chicago": 0.27,
  "Houston": 0.22, "Philadelphia": 0.28, "Miami": 0.22, "Seattle": 0.22, "Boston": 0.28,
  "Washington D.C.": 0.27, "Atlanta": 0.27, "Charlotte": 0.26, "Detroit": 0.27, "Minneapolis": 0.30,
  "Denver": 0.26, "Phoenix": 0.23, "New Orleans": 0.25, "Nashville": 0.24, "Kansas City (MO)": 0.26,
  "Cleveland": 0.25, "Portland (OR)": 0.29, "Las Vegas": 0.22,
};

const DEFAULT_TAX_RATE = 0.25;
const AVG_GAS_PRICE_PER_LITER = 1.70;
const AVG_ELECTRICITY_COST_PER_KWH = 0.15;
const ANNUAL_BOOKS_FEES_ESTIMATE = 2000;

const getTaxRateForCity = (city) => TAX_RATES_BY_REGION[city] || DEFAULT_TAX_RATE;
const getHomeCurrencyForCity = (city) => CANADIAN_CITIES.includes(city) ? 'CAD' : 'USD';

const formatCurrency = (value, currency = 'CAD') => {
  const safeVal = Number.isFinite(Number(value)) ? Number(value) : 0;
  try {
    return new Intl.NumberFormat('en-CA', { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(safeVal);
  } catch {
    return `$${safeVal.toFixed(2)}`;
  }
};

const calculateMonthlyIncomeAfterTax = (annualSalary, city) => {
  const taxRate = getTaxRateForCity(city);
  return (annualSalary / 12) * (1 - taxRate);
};

const calculateLandTransferTax = (propertyValue, city) => {
  let tax = 0;
  if (propertyValue <= 55000) tax = propertyValue * 0.005;
  else if (propertyValue <= 250000) tax = (55000 * 0.005) + ((propertyValue - 55000) * 0.01);
  else if (propertyValue <= 400000) tax = (55000 * 0.005) + (195000 * 0.01) + ((propertyValue - 250000) * 0.015);
  else if (propertyValue <= 2000000) tax = (55000 * 0.005) + (195000 * 0.01) + (150000 * 0.015) + ((propertyValue - 400000) * 0.02);
  else tax = (55000 * 0.005) + (195000 * 0.01) + (150000 * 0.015) + (1600000 * 0.02) + ((propertyValue - 2000000) * 0.025);
  if (city === "Toronto") tax *= 2;
  return tax;
};

// ==========================================
// VISUAL CHART COMPONENTS (Zero-Dependency)
// ==========================================

const BarComparisonChart = ({ title, subtitle, items, currency = 'CAD' }) => {
  const maxVal = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="bg-white rounded-2xl border-2 border-indigo-100 p-4 sm:p-5 shadow-sm mt-5">
      <h4 className="font-extrabold text-indigo-950 text-base">{title}</h4>
      {subtitle && <p className="text-xs text-gray-500 mb-3">{subtitle}</p>}
      <div className="space-y-3 mt-3">
        {items.map((item) => {
          const pct = Math.max(2, Math.min(100, (item.value / maxVal) * 100));
          return (
            <div key={item.label}>
              <div className="flex justify-between text-xs font-bold text-gray-700 mb-1">
                <span className="truncate pr-2">{item.label}</span>
                <span className="shrink-0 text-gray-900">{formatCurrency(item.value, currency)}</span>
              </div>
              <div className="w-full h-5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${item.color || 'bg-indigo-500'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const InvestmentGrowthChart = ({ series }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const width = 620;
  const height = 240;
  const padL = 56;
  const padR = 18;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxY = Math.max(1000, ...series.map((d) => d.total)) * 1.08;
  const maxYear = Math.max(1, series.length - 1);

  const xPos = (yr) => padL + (yr / maxYear) * plotW;
  const yPos = (val) => padT + plotH - (val / maxY) * plotH;

  const totalLine = series.map((d) => `${xPos(d.year)},${yPos(d.total)}`).join(' ');
  const contribLine = series.map((d) => `${xPos(d.year)},${yPos(d.contributed)}`).join(' ');

  const totalArea = `${padL},${padT + plotH} ${totalLine} ${xPos(maxYear)},${padT + plotH}`;
  const contribArea = `${padL},${padT + plotH} ${contribLine} ${xPos(maxYear)},${padT + plotH}`;

  const activePoint = hoveredIdx !== null ? series[hoveredIdx] : series[series.length - 1];

  return (
    <div className="bg-white rounded-2xl border-2 border-orange-200 p-4 sm:p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="font-extrabold text-orange-950 text-base">📊 Projected Growth Over Time</h4>
          <p className="text-xs text-gray-500">Hover or tap any dot to inspect that year!</p>
        </div>
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" /> Your Contributions</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-orange-500 inline-block" /> Total Value (with Growth)</span>
        </div>
      </div>

      <div className="bg-orange-50 border border-orange-200 rounded-xl px-3.5 py-2 mb-3 flex flex-wrap justify-between gap-2 text-xs font-bold text-orange-950">
        <span>Year {activePoint.year}</span>
        <span>Put In: <strong className="text-indigo-700">{formatCurrency(activePoint.contributed)}</strong></span>
        <span>Growth Earned: <strong className="text-emerald-700">{formatCurrency(activePoint.total - activePoint.contributed)}</strong></span>
        <span>Total: <strong className="text-orange-700">{formatCurrency(activePoint.total)}</strong></span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[320px] h-auto">
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const val = maxY * t;
            const y = yPos(val);
            return (
              <g key={t}>
                <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#E2E8F0" strokeDasharray="4 4" />
                <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontWeight="600">
                  {val >= 1000 ? `$${Math.round(val / 1000)}k` : `$${Math.round(val)}`}
                </text>
              </g>
            );
          })}

          <polygon points={totalArea} fill="#F97316" fillOpacity="0.18" />
          <polygon points={contribArea} fill="#6366F1" fillOpacity="0.22" />
          <polyline points={totalLine} fill="none" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
          <polyline points={contribLine} fill="none" stroke="#4F46E5" strokeWidth="2.5" strokeLinejoin="round" />

          {series.map((d, idx) => (
            <circle
              key={d.year}
              cx={xPos(d.year)}
              cy={yPos(d.total)}
              r={hoveredIdx === idx ? 6 : 3.5}
              fill="#EA580C"
              stroke="#FFF"
              strokeWidth="1.5"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setHoveredIdx(idx)}
            />
          ))}

          <text x={padL} y={height - 10} fontSize="10" fill="#64748B" fontWeight="700">Year 0</text>
          <text x={width - padR} y={height - 10} textAnchor="end" fontSize="10" fill="#64748B" fontWeight="700">Year {maxYear}</text>
        </svg>
      </div>
    </div>
  );
};

// ==========================================
// CARTOON SEL COACH CHARACTERS (SVG)
// ==========================================

const CharacterAvatar = ({ id }) => {
  const avatars = {
    nova: (
      <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0 drop-shadow">
        <circle cx="40" cy="40" r="38" fill="#6366F1" stroke="#E0E7FF" strokeWidth="4" />
        <ellipse cx="40" cy="46" rx="22" ry="20" fill="#FDE68A" />
        <path d="M18 40 C20 18, 60 18, 62 40 C56 29, 24 29, 18 40 Z" fill="#312E81" />
        <circle cx="32" cy="46" r="3.2" fill="#1E1B4B" />
        <circle cx="48" cy="46" r="3.2" fill="#1E1B4B" />
        <circle cx="33" cy="45" r="1" fill="#FFF" />
        <circle cx="49" cy="45" r="1" fill="#FFF" />
        <path d="M33 55 Q40 62 47 55" stroke="#1E1B4B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <circle cx="62" cy="20" r="6" fill="#F472B6" />
        <path d="M62 12 L63.5 18 L69.5 19.5 L63.5 21 L62 27 L60.5 21 L54.5 19.5 L60.5 18 Z" fill="#FEF08A" />
      </svg>
    ),
    finn: (
      <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0 drop-shadow">
        <circle cx="40" cy="40" r="38" fill="#14B8A6" stroke="#CCFBF1" strokeWidth="4" />
        <ellipse cx="40" cy="47" rx="22" ry="20" fill="#FED7AA" />
        <path d="M17 38 Q40 12 63 38 Z" fill="#0F766E" />
        <rect x="24" y="41" width="13" height="10" rx="4" fill="none" stroke="#115E59" strokeWidth="2.5" />
        <rect x="43" y="41" width="13" height="10" rx="4" fill="none" stroke="#115E59" strokeWidth="2.5" />
        <line x1="37" y1="46" x2="43" y2="46" stroke="#115E59" strokeWidth="2.5" />
        <circle cx="30.5" cy="46" r="2.5" fill="#134E4A" />
        <circle cx="49.5" cy="46" r="2.5" fill="#134E4A" />
        <path d="M32 56 Q40 61 48 56" stroke="#134E4A" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      </svg>
    ),
    pixel: (
      <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0 drop-shadow">
        <circle cx="40" cy="40" r="38" fill="#A855F7" stroke="#F3E8FF" strokeWidth="4" />
        <rect x="20" y="24" width="40" height="36" rx="12" fill="#F8FAFC" stroke="#581C87" strokeWidth="3" />
        <line x1="40" y1="12" x2="40" y2="24" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
        <circle cx="40" cy="11" r="4" fill="#FDE047" />
        <rect x="26" y="34" width="28" height="14" rx="7" fill="#3B0764" />
        <circle cx="33" cy="41" r="3" fill="#22D3EE" />
        <circle cx="47" cy="41" r="3" fill="#22D3EE" />
        <path d="M33 53 Q40 58 47 53" stroke="#581C87" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
    zuri: (
      <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0 drop-shadow">
        <circle cx="40" cy="40" r="38" fill="#F97316" stroke="#FFEDD5" strokeWidth="4" />
        <circle cx="40" cy="24" r="10" fill="#431407" />
        <ellipse cx="40" cy="46" rx="21" ry="20" fill="#D97706" />
        <path d="M19 42 Q40 22 61 42 Q55 30 40 30 Q25 30 19 42 Z" fill="#431407" />
        <circle cx="32" cy="46" r="3" fill="#1C1917" />
        <circle cx="48" cy="46" r="3" fill="#1C1917" />
        <circle cx="33" cy="45" r="1" fill="#FFF" />
        <circle cx="49" cy="45" r="1" fill="#FFF" />
        <path d="M32 54 Q40 62 48 54" stroke="#FFF" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="62" cy="58" r="7" fill="#22C55E" />
        <path d="M58.5 58 L61 60.5 L65.5 55.5" stroke="#FFF" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
    )
  };
  return avatars[id] || avatars.nova;
};

const CoachCard = ({ characterId, name, selSkill, message, criticalQuestion, reflectionHint, accentClass }) => {
  const [showHint, setShowHint] = useState(false);
  return (
    <div className={`rounded-2xl border-2 p-4 sm:p-5 mb-6 flex flex-col sm:flex-row gap-4 items-start shadow-md ${accentClass}`}>
      <CharacterAvatar id={characterId} />
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="font-extrabold text-gray-900 text-base">{name}</span>
          <span className="text-xs font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-white/80 text-indigo-800 border border-indigo-200">
            Ontario Math SEL: {selSkill}
          </span>
        </div>
        <p className="text-sm text-gray-800 leading-relaxed mb-3">{message}</p>
        <div className="bg-white/85 rounded-xl p-3 border border-black/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-indigo-900">
              🤔 Think About It: <span className="font-semibold text-gray-800">{criticalQuestion}</span>
            </p>
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition shrink-0 print:hidden"
            >
              {showHint ? 'Hide Idea' : 'Need a Clue?'}
            </button>
          </div>
          {showHint && (
            <p className="mt-2 text-xs text-indigo-800 bg-indigo-50 p-2 rounded-lg border border-indigo-100">
              💡 {reflectionHint}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// REUSABLE UI CONTROLS
// ==========================================

const SearchableSelectInput = ({ label, value, onChange, options }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredOptions = useMemo(() => {
    if (!searchTerm.trim()) return options;
    return options.filter((option) => option.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm, options]);

  const handleSelect = (option) => {
    onChange(option);
    setSearchTerm('');
    setIsOpen(false);
  };

  return (
    <div className="mb-4 relative">
      <label className="block text-gray-800 text-sm font-bold mb-1.5">{label}:</label>
      <input
        type="text"
        value={isOpen ? searchTerm : value}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => {
          setSearchTerm('');
          setIsOpen(true);
        }}
        onBlur={() => setTimeout(() => { setIsOpen(false); setSearchTerm(''); }, 180)}
        placeholder="Click to browse all cities or type to search..."
        className="shadow-sm border-2 border-indigo-100 rounded-xl w-full py-2.5 px-3 text-gray-800 leading-tight focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 bg-white transition"
      />
      {isOpen && (
        <ul className="absolute z-20 w-full bg-white border-2 border-indigo-200 rounded-xl mt-1 max-h-60 overflow-y-auto shadow-xl">
          {filteredOptions.length > 0 ? filteredOptions.map((option) => (
            <li
              key={option}
              className={`px-3 py-2 cursor-pointer text-sm ${option === value ? 'bg-indigo-100 font-bold text-indigo-800' : 'hover:bg-violet-50'}`}
              onMouseDown={() => handleSelect(option)}
            >
              {option}
            </li>
          )) : (
            <li className="px-3 py-2 text-sm text-gray-500">No matching cities found</li>
          )}
        </ul>
      )}
    </div>
  );
};

const NumberInput = ({ label, value, onChange, min = 0, max, step = 1, currency = false }) => (
  <div className="mb-4">
    <label className="block text-gray-800 text-sm font-bold mb-1.5">
      {label}{currency ? ' ($)' : ''}:
    </label>
    <input
      type="number"
      value={value === undefined || value === null ? '' : value}
      onChange={(e) => onChange(Number(e.target.value || 0))}
      min={min}
      max={max}
      step={step}
      className="shadow-sm border-2 border-indigo-100 rounded-xl w-full py-2.5 px-3 text-gray-800 leading-tight focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 bg-white transition"
    />
  </div>
);

const SelectInput = ({ label, value, onChange, options }) => (
  <div className="mb-4">
    <label className="block text-gray-800 text-sm font-bold mb-1.5">{label}:</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="shadow-sm border-2 border-indigo-100 rounded-xl w-full py-2.5 px-3 text-gray-800 leading-tight focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-400 bg-white transition"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

const TabButton = ({ label, emoji, onClick, active }) => (
  <button
    onClick={onClick}
    className={`py-2.5 px-4 rounded-2xl font-bold text-sm transition-all duration-200 flex items-center gap-1.5 ${
      active
        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg scale-[1.03]'
        : 'bg-indigo-50 text-indigo-900 hover:bg-indigo-100 border border-indigo-100'
    }`}
  >
    <span>{emoji}</span>
    <span>{label}</span>
  </button>
);

// ==========================================
// MAIN APP COMPONENT
// ==========================================

export default function App() {
  const [selectedTab, setSelectedTab] = useState('profile');
  const [fxRatesFromCad, setFxRatesFromCad] = useState(FALLBACK_FX_FROM_CAD);
  const [fxStatus, setFxStatus] = useState('offline');

  // Money Personality / Investor Profile State
  const [surveyAnswers, setSurveyAnswers] = useState({ q1: 2, q2: 2, q3: 2 });
  const [selectedProfileId, setSelectedProfileId] = useState('balanced');
  const [profileAppliedBanner, setProfileAppliedBanner] = useState(false);

  // Shared City / Tax State
  const allCities = useMemo(() => Object.keys(HOME_MARKET_DATA).sort(), []);
  const [cityChoice, setCityChoice] = useState('Charlottetown');
  const currentCityData = HOME_MARKET_DATA[cityChoice] || HOME_MARKET_DATA["Ontario (General)"];
  const homeCurrency = getHomeCurrencyForCity(cityChoice);
  const appliedTaxRate = getTaxRateForCity(cityChoice);

  // Education State (Postgraduate preserved)
  const [selectedEducationPathway, setSelectedEducationPathway] = useState("University");
  const [selectedUndergraduateProgram, setSelectedUndergraduateProgram] = useState("Bachelor of Computer Science (BCS)");
  const [isPursuingPostgraduate, setIsPursuingPostgraduate] = useState(false);
  const [selectedPostgraduateProgram, setSelectedPostgraduateProgram] = useState("Master of Science (MSc)");
  const [selectedEducationProgram, setSelectedEducationProgram] = useState("Accounting Diploma");
  const [selectedLivingArrangement, setSelectedLivingArrangement] = useState("Living in Residence");

  // Career State
  const careerOptions = useMemo(() => Object.keys(CAREER_DATA).sort(), []);
  const [careerChoice, setCareerChoice] = useState("Software Developer");
  const [comparisonCareer1, setComparisonCareer1] = useState("Registered Nurse");
  const [comparisonCareer2, setComparisonCareer2] = useState("Electrician");

  // Transportation State
  const [transportationMethod, setTransportationMethod] = useState('vehicle');
  const [vehicleType, setVehicleType] = useState(Object.keys(VEHICLE_DATA)[0]);
  const [distanceDriven, setDistanceDriven] = useState(500);

  // Housing State
  const [homeOwnershipType, setHomeOwnershipType] = useState('rent');
  const [selectedNumBedrooms, setSelectedNumBedrooms] = useState('1');
  const [housingType, setHousingType] = useState("Condo");
  const [downPaymentPercentage, setDownPaymentPercentage] = useState(20);
  const [interestRate, setInterestRate] = useState(5.0);
  const [amortizationPeriod, setAmortizationPeriod] = useState(25);

  // Vacation State
  const [intendToTakeVacation, setIntendToTakeVacation] = useState(false);
  const [selectedVacationRegion, setSelectedVacationRegion] = useState("Europe");
  const [durationDays, setDurationDays] = useState(7);
  const [numPeople, setNumPeople] = useState(1);
  const [vacationDiscretionaryForeign, setVacationDiscretionaryForeign] = useState(500);

  // Investment, Registered Accounts & Savings State
  const [selectedRegisteredAccount, setSelectedRegisteredAccount] = useState("TFSA");
  const [contributionSchedule, setContributionSchedule] = useState("Monthly");
  const [initialInvestment, setInitialInvestment] = useState(1000);
  const [contributionAmount, setContributionAmount] = useState(250);
  const [investmentPeriod, setInvestmentPeriod] = useState(10);
  const [investmentType, setInvestmentType] = useState("Mutual Funds");
  const [goalAmount, setGoalAmount] = useState(5000);
  const [currentSavings, setCurrentSavings] = useState(1000);

  const activeProfile = INVESTOR_PROFILES[selectedProfileId] || INVESTOR_PROFILES.balanced;
  const activeAccount = REGISTERED_ACCOUNTS[selectedRegisteredAccount] || REGISTERED_ACCOUNTS.TFSA;
  const scheduleInfo = CONTRIBUTION_SCHEDULES[contributionSchedule] || CONTRIBUTION_SCHEDULES.Monthly;

  const annualContribution = contributionAmount * scheduleInfo.periodsPerYear;
  const monthlyContribution = annualContribution / 12;

  const handleSurveyAnswer = (questionId, score) => {
    const next = { ...surveyAnswers, [questionId]: score };
    setSurveyAnswers(next);
    const total = next.q1 + next.q2 + next.q3;
    const matched = total <= 4 ? 'cautious' : total <= 7 ? 'balanced' : 'bold';
    setSelectedProfileId(matched);
    setProfileAppliedBanner(false);
  };

  const applyProfileToPlan = (profileId = selectedProfileId) => {
    const p = INVESTOR_PROFILES[profileId] || INVESTOR_PROFILES.balanced;
    setSelectedProfileId(profileId);
    setInvestmentType(p.recommendedInvestment);
    setContributionSchedule("Monthly");
    setContributionAmount(p.recommendedMonthly);
    setProfileAppliedBanner(true);
  };

  useEffect(() => {
    fetch('/api/live-data')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        const cadToUsd = parseFloat(data.cadToUsd || data.rate);
        if (Number.isFinite(cadToUsd) && cadToUsd > 0) {
          setFxRatesFromCad((prev) => ({ ...prev, USD: cadToUsd }));
          setFxStatus('live');
        }
      })
      .catch(() => setFxStatus('offline'));
  }, []);

  // ==========================================
  // REAL-TIME CALCULATIONS
  // ==========================================

  const eduSummary = useMemo(() => {
    let cost = 0, years = 0, careers = [];
    if (selectedEducationPathway === "University") {
      const ug = EDUCATION_PATHWAYS_DATA.University["Undergraduate Degrees"][selectedUndergraduateProgram];
      if (ug) { cost += ug.cost; years += ug.time; careers = [...ug.careers]; }
      if (isPursuingPostgraduate) {
        const pg = EDUCATION_PATHWAYS_DATA.University["Postgraduate Degrees"][selectedPostgraduateProgram];
        if (pg) { cost += pg.cost; years += pg.time; careers = [...new Set([...careers, ...pg.careers])]; }
      }
    } else if (selectedEducationPathway === "College") {
      const d = EDUCATION_PATHWAYS_DATA.College["Diploma Programs"][selectedEducationProgram];
      if (d) { cost += d.cost; years += d.time; careers = [...d.careers]; }
    } else if (selectedEducationPathway === "Apprenticeship") {
      const t = EDUCATION_PATHWAYS_DATA.Apprenticeship["Trades"][selectedEducationProgram];
      if (t) { cost += t.cost; years += t.time; careers = [...t.careers]; }
    }
    const monthlyLiving =
      selectedLivingArrangement === "Living in Residence" ? 1200 :
      selectedLivingArrangement === "Living at Home" ? 200 :
      (currentCityData.rent + currentCityData.utilities + currentCityData.groceries + currentCityData.miscellaneous * 0.5);
    const booksFees = ANNUAL_BOOKS_FEES_ESTIMATE * years;
    const totalLiving = monthlyLiving * years * 12;
    return { tuition: cost, years, careers, monthlyLiving, booksFees, totalLiving, grandTotal: cost + booksFees + totalLiving };
  }, [selectedEducationPathway, selectedUndergraduateProgram, isPursuingPostgraduate, selectedPostgraduateProgram, selectedEducationProgram, selectedLivingArrangement, currentCityData]);

  const careerObj = CAREER_DATA[careerChoice] || { medianSalary: 60000, education: 'N/A', outlook: 'N/A', description: '' };
  const comp1Obj = CAREER_DATA[comparisonCareer1] || { medianSalary: 60000 };
  const comp2Obj = CAREER_DATA[comparisonCareer2] || { medianSalary: 60000 };
  const monthlyIncomeAfterTax = calculateMonthlyIncomeAfterTax(careerObj.medianSalary, cityChoice);

  const vehicle = VEHICLE_DATA[vehicleType];
  const monthlyVehicleLoan = vehicle.purchasePrice / 60;
  const monthlyFuelCost = vehicle.fuelType === 'Electric'
    ? (distanceDriven / 100) * 15 * AVG_ELECTRICITY_COST_PER_KWH
    : (distanceDriven / 100) * vehicle.fuelEfficiency * AVG_GAS_PRICE_PER_LITER;
  const monthlyVehicleTotal = monthlyVehicleLoan + monthlyFuelCost + vehicle.maintenanceCost + vehicle.insuranceCost + vehicle.depreciation;
  const activeTransportationCost = transportationMethod === 'vehicle' ? monthlyVehicleTotal : currentCityData.transportation;

  const cityHousing = MOCK_HOUSING_MARKET_DATA[cityChoice] || MOCK_HOUSING_MARKET_DATA["Ontario (General)"];
  const estimatedRent = cityHousing.rent[selectedNumBedrooms] || currentCityData.rent;
  const propertyValue = cityHousing.buy[housingType]?.[selectedNumBedrooms] || 350000;
  const loanAmount = propertyValue * (1 - downPaymentPercentage / 100);
  const rMort = (interestRate / 100) / 12;
  const nMort = amortizationPeriod * 12;
  const monthlyMortgage = rMort > 0 ? loanAmount * (rMort * Math.pow(1 + rMort, nMort)) / (Math.pow(1 + rMort, nMort) - 1) : loanAmount / nMort;
  const monthlyPropertyTax = (propertyValue * 0.01) / 12;
  const monthlyHomeInsurance = 1250 / 12;
  const monthlyMaintenance = (propertyValue * (HOUSING_TYPES[housingType]?.maintenanceFactor || 0.06)) / 12;
  const totalBuyMonthly = monthlyMortgage + monthlyPropertyTax + monthlyHomeInsurance + monthlyMaintenance + currentCityData.utilities;
  const totalRentMonthly = estimatedRent + currentCityData.utilities;
  const activeHousingCost = homeOwnershipType === 'rent' ? totalRentMonthly : totalBuyMonthly;
  const oneTimeClosingCosts = homeOwnershipType === 'buy'
    ? calculateLandTransferTax(propertyValue, cityChoice) + (propertyValue >= 500000 ? 12000 : 7500)
    : 0;

  const vacRegion = VACATION_COSTS_BY_REGION[selectedVacationRegion];
  const destCurrency = vacRegion.currency;
  const numWeeks = Math.max(1, durationDays / 7);
  const vacBaseCad = (vacRegion.transportation + vacRegion.accommodation + vacRegion.foodDining + vacRegion.activitiesEntertainment + vacRegion.travelNecessities) * numPeople * numWeeks;
  const cadToDestRate = fxRatesFromCad[destCurrency] || 1.0;
  const discretionaryCad = vacationDiscretionaryForeign / cadToDestRate;
  const totalVacationCad = vacBaseCad + discretionaryCad;
  const monthlyVacationSavingsCad = intendToTakeVacation ? totalVacationCad / 12 : 0;

  const investmentSeries = useMemo(() => {
    const rate = INVESTMENT_TYPES[investmentType].averageReturn;
    const rows = [{ year: 0, contributed: initialInvestment, total: initialInvestment }];
    let total = initialInvestment;
    let contributed = initialInvestment;
    for (let yr = 1; yr <= investmentPeriod; yr++) {
      contributed += annualContribution;
      total = (total + annualContribution) * (1 + rate);
      rows.push({ year: yr, contributed, total });
    }
    return rows;
  }, [initialInvestment, annualContribution, investmentPeriod, investmentType]);

  const invFutureValue = investmentSeries[investmentSeries.length - 1]?.total || initialInvestment;

  const foodExpense = currentCityData.groceries;
  const entertainmentExpense = Math.round(currentCityData.miscellaneous * 0.4 * 100) / 100;
  const otherExpense = Math.round(currentCityData.miscellaneous * 0.6 * 100) / 100;
  const totalMonthlyExpenses =
    activeHousingCost +
    activeTransportationCost +
    foodExpense +
    entertainmentExpense +
    otherExpense +
    monthlyContribution +
    monthlyVacationSavingsCad;
  const monthlyBudgetBalance = monthlyIncomeAfterTax - totalMonthlyExpenses;

  const remainingGoal = Math.max(0, goalAmount - currentSavings);
  const monthsToGoal = monthlyContribution > 0 ? Math.ceil(remainingGoal / monthlyContribution) : Infinity;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-violet-500 to-cyan-400 p-4 sm:p-8 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* WealthQuest Hero Header with Compass Coin Logo */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-6 text-white print:hidden">
          <div className="flex items-center gap-4">
            <img
              src="/wealthquest-logo.gif"
              alt="WealthQuest Compass Coin logo"
              className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-lg shrink-0"
            />
            <div>
              <div className="inline-block bg-white/20 backdrop-blur-sm text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                🚀 Grade 8 Future Lab • Ontario Math SEL Edition
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight drop-shadow-sm">
                WealthQuest
              </h1>
              <p className="text-sm sm:text-base text-indigo-50 font-medium mt-1">
                Test big life choices, ask bold questions, and watch your budget update live!
              </p>
            </div>
          </div>
          <div className="bg-white/95 text-indigo-900 rounded-2xl px-4 py-2 text-xs font-bold flex items-center gap-2 shadow-lg">
            <span className={`h-3 w-3 rounded-full ${fxStatus === 'live' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
            <span>
              {fxStatus === 'live'
                ? `Live FX • 1 CAD = ${fxRatesFromCad.USD.toFixed(4)} USD`
                : `Demo FX • 1 CAD = ${fxRatesFromCad.USD.toFixed(2)} USD`}
            </span>
          </div>
        </header>

        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-5 sm:p-8 border border-white/60">
          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 mb-6 print:hidden">
            <TabButton emoji="🧭" label="My Profile" onClick={() => setSelectedTab('profile')} active={selectedTab === 'profile'} />
            <TabButton emoji="🎓" label="Education" onClick={() => setSelectedTab('education')} active={selectedTab === 'education'} />
            <TabButton emoji="💼" label="Career" onClick={() => setSelectedTab('career')} active={selectedTab === 'career'} />
            <TabButton emoji="🏠" label="Housing" onClick={() => setSelectedTab('housing')} active={selectedTab === 'housing'} />
            <TabButton emoji="🚗" label="Transport" onClick={() => setSelectedTab('transportation')} active={selectedTab === 'transportation'} />
            <TabButton emoji="✈️" label="Vacation" onClick={() => setSelectedTab('vacation')} active={selectedTab === 'vacation'} />
            <TabButton emoji="📈" label="Investing" onClick={() => setSelectedTab('investment')} active={selectedTab === 'investment'} />
            <TabButton emoji="💰" label="My Budget" onClick={() => setSelectedTab('budget')} active={selectedTab === 'budget'} />
            <button
              onClick={() => window.print()}
              className="ml-auto py-2.5 px-4 rounded-2xl font-bold text-sm bg-emerald-500 text-white hover:bg-emerald-600 shadow-md transition flex items-center gap-1.5"
            >
              <span>🖨️</span>
              <span>Print / PDF</span>
            </button>
          </div>

          {/* PROFILE / PERSONALITY SURVEY TAB */}
          {selectedTab === 'profile' && (
            <>
              <CoachCard
                characterId="zuri"
                name="Zuri"
                selSkill="Self-Awareness & Sense of Identity"
                accentClass="bg-gradient-to-r from-amber-50 to-indigo-50 border-amber-200"
                message={activeProfile.selTip}
                criticalQuestion="There is no 'wrong' money personality! Knowing how you react to risk helps you make calm choices instead of following what everyone else is doing."
                reflectionHint="Answer the 3 quick questions below—or click ANY of the 3 profile cards directly to disagree and test a different style!"
              />

              <div className="grid lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-slate-50 p-5 rounded-2xl border-2 border-indigo-100 space-y-4">
                  <h2 className="text-2xl font-extrabold text-indigo-900">🧭 Money Personality Quiz</h2>
                  {PROFILE_QUESTIONS.map((q) => (
                    <div key={q.id} className="bg-white p-4 rounded-xl border border-indigo-100 shadow-sm">
                      <p className="font-bold text-sm text-gray-800 mb-2.5">{q.text}</p>
                      <div className="space-y-2">
                        {q.options.map((opt) => (
                          <label
                            key={opt.score}
                            className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-sm cursor-pointer transition ${
                              surveyAnswers[q.id] === opt.score
                                ? 'bg-indigo-50 border-indigo-400 font-semibold text-indigo-900'
                                : 'border-gray-200 hover:bg-gray-50'
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={surveyAnswers[q.id] === opt.score}
                              onChange={() => handleSurveyAnswer(q.id, opt.score)}
                              className="mt-0.5"
                            />
                            <span>{opt.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-extrabold text-indigo-900">Pick or Confirm Your Investor Profile</h3>
                  <div className="grid gap-3">
                    {Object.values(INVESTOR_PROFILES).map((p) => {
                      const isSelected = selectedProfileId === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => { setSelectedProfileId(p.id); setProfileAppliedBanner(false); }}
                          className={`text-left p-4 rounded-2xl border-2 bg-gradient-to-r transition ${p.color} ${isSelected ? p.activeRing + ' shadow-lg' : 'opacity-85 hover:opacity-100'}`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-lg font-black text-gray-900">{p.emoji} {p.title}</span>
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/80 text-gray-800 border border-black/10">
                              {p.badge}
                            </span>
                          </div>
                          <p className="text-xs text-gray-700 mb-2">{p.summary}</p>
                          <div className="text-xs font-bold text-indigo-900">
                            Matches: {p.recommendedInvestment} • Suggested Target: {formatCurrency(p.recommendedMonthly)}/mo
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => applyProfileToPlan(selectedProfileId)}
                      className="flex-1 py-3 px-5 rounded-2xl font-extrabold text-sm bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-700 hover:to-violet-700 shadow-md transition"
                    >
                      ✨ Apply "{activeProfile.title}" to My Plan
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedTab('education')}
                      className="py-3 px-5 rounded-2xl font-bold text-sm bg-indigo-100 text-indigo-900 hover:bg-indigo-200 transition"
                    >
                      Next: Education →
                    </button>
                  </div>

                  {profileAppliedBanner && (
                    <div className="p-3 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 text-sm font-bold">
                      ✅ Applied! Your Investing tab is now set to <strong>{activeProfile.recommendedInvestment}</strong> with a <strong>{formatCurrency(activeProfile.recommendedMonthly)}/mo</strong> contribution synced to your Budget.
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* EDUCATION TAB */}
          {selectedTab === 'education' && (
            <>
              <CoachCard
                characterId="nova"
                name="Nova"
                selSkill="Self-Awareness & Sense of Identity"
                accentClass="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200"
                message="Your path doesn't have to look like anyone else's! College diplomas, skilled trades apprenticeships, and university degrees can all lead to awesome careers."
                criticalQuestion={`Right now your path takes ${eduSummary.years} years and costs ${formatCurrency(eduSummary.grandTotal)}. How would living at home vs. in residence change how quickly you start debt-free?`}
                reflectionHint="Switch the 'Living Arrangement' dropdown and watch the cost bar chart below update live!"
              />
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-indigo-100">
                  <h2 className="text-2xl font-extrabold text-indigo-800 mb-4">🎓 Education Pathway</h2>
                  <SelectInput label="Pathway" value={selectedEducationPathway} onChange={(val) => {
                    setSelectedEducationPathway(val);
                    if (val === 'College') setSelectedEducationProgram(Object.keys(EDUCATION_PATHWAYS_DATA.College["Diploma Programs"])[0]);
                    if (val === 'Apprenticeship') setSelectedEducationProgram(Object.keys(EDUCATION_PATHWAYS_DATA.Apprenticeship["Trades"])[0]);
                    if (val !== 'University') setIsPursuingPostgraduate(false);
                  }} options={Object.keys(EDUCATION_PATHWAYS_DATA)} />

                  {selectedEducationPathway === "University" ? (
                    <>
                      <SelectInput label="Undergraduate Program" value={selectedUndergraduateProgram} onChange={setSelectedUndergraduateProgram} options={Object.keys(EDUCATION_PATHWAYS_DATA.University["Undergraduate Degrees"])} />
                      <label className="flex items-center gap-2 mb-4 text-sm font-bold text-indigo-900 cursor-pointer bg-indigo-50 p-3 rounded-xl border border-indigo-200">
                        <input type="checkbox" checked={isPursuingPostgraduate} onChange={(e) => setIsPursuingPostgraduate(e.target.checked)} className="h-4 w-4 text-indigo-600 rounded" />
                        Pursue Postgraduate Degree? (Master's / PhD)
                      </label>
                      {isPursuingPostgraduate && (
                        <SelectInput label="Postgraduate Program" value={selectedPostgraduateProgram} onChange={setSelectedPostgraduateProgram} options={Object.keys(EDUCATION_PATHWAYS_DATA.University["Postgraduate Degrees"])} />
                      )}
                    </>
                  ) : (
                    <SelectInput label="Program" value={selectedEducationProgram} onChange={setSelectedEducationProgram} options={Object.keys(selectedEducationPathway === 'College' ? EDUCATION_PATHWAYS_DATA.College["Diploma Programs"] : EDUCATION_PATHWAYS_DATA.Apprenticeship["Trades"])} />
                  )}

                  <SelectInput label="Living Arrangement" value={selectedLivingArrangement} onChange={setSelectedLivingArrangement} options={["Living in Residence", "Living Off-Campus", "Living at Home"]} />
                  <SearchableSelectInput label="City for Living Cost" value={cityChoice} onChange={setCityChoice} options={allCities} />
                </div>

                <div className="bg-gradient-to-br from-indigo-50 to-violet-100 p-6 rounded-2xl border-2 border-indigo-200 space-y-3 text-sm">
                  <h3 className="text-xl font-black text-indigo-900 mb-3">📊 Education Cost Snapshot</h3>
                  <p><strong>Duration:</strong> {eduSummary.years} years</p>
                  <p><strong>Tuition Total:</strong> {formatCurrency(eduSummary.tuition)}</p>
                  <p><strong>Books & Incidental Fees:</strong> {formatCurrency(eduSummary.booksFees)}</p>
                  <p><strong>Monthly Living ({cityChoice}):</strong> {formatCurrency(eduSummary.monthlyLiving)}</p>
                  <p><strong>Total Living Expenses:</strong> {formatCurrency(eduSummary.totalLiving)}</p>
                  <p className="text-2xl font-black text-indigo-900 pt-3 border-t-2 border-indigo-200">Total Cost: {formatCurrency(eduSummary.grandTotal)}</p>
                </div>
              </div>
              <BarComparisonChart
                title="📊 Education Cost Breakdown"
                subtitle="Compare tuition against books and living expenses."
                items={[
                  { label: "Tuition Total", value: eduSummary.tuition, color: "bg-indigo-500" },
                  { label: "Books & Incidental Fees", value: eduSummary.booksFees, color: "bg-cyan-500" },
                  { label: `Living Costs (${selectedLivingArrangement})`, value: eduSummary.totalLiving, color: "bg-violet-500" }
                ]}
              />
            </>
          )}

          {/* CAREER TAB */}
          {selectedTab === 'career' && (
            <>
              <CoachCard
                characterId="nova"
                name="Nova"
                selSkill="Positive Motivation & Perseverance"
                accentClass="bg-gradient-to-r from-violet-50 to-fuchsia-50 border-violet-200"
                message="You are allowed to dream big AND be realistic with numbers! Taxes take a slice of every paycheck—knowing your take-home pay helps you plan with confidence."
                criticalQuestion={`You chose ${careerChoice} in ${cityChoice} (${(appliedTaxRate * 100).toFixed(1)}% tax). Would you rather earn more in a high-cost city, or earn slightly less where rent is way cheaper?`}
                reflectionHint="Use the chart below to compare your chosen career's annual income side by side with two other careers!"
              />
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-violet-100">
                  <h2 className="text-2xl font-extrabold text-violet-800 mb-4">💼 Career & Income</h2>
                  <SelectInput label="Chosen Career (Syncs to Budget)" value={careerChoice} onChange={setCareerChoice} options={careerOptions} />
                  <SearchableSelectInput label="City (Determines Tax Rate)" value={cityChoice} onChange={setCityChoice} options={allCities} />
                  <SelectInput label="Compare Career 1" value={comparisonCareer1} onChange={setComparisonCareer1} options={careerOptions} />
                  <SelectInput label="Compare Career 2" value={comparisonCareer2} onChange={setComparisonCareer2} options={careerOptions} />
                </div>
                <div className="bg-gradient-to-br from-violet-50 to-fuchsia-100 p-6 rounded-2xl border-2 border-violet-200 space-y-3 text-sm">
                  <h3 className="text-xl font-black text-violet-900 mb-2">{careerChoice}</h3>
                  <p><strong>Annual Salary:</strong> {formatCurrency(careerObj.medianSalary)}</p>
                  <p><strong>Monthly Gross:</strong> {formatCurrency(careerObj.medianSalary / 12)}</p>
                  <p><strong>Est. Tax Rate ({cityChoice}):</strong> {(appliedTaxRate * 100).toFixed(1)}%</p>
                  <p className="text-xl font-black text-violet-900 pt-3 border-t-2 border-violet-200">
                    Net Monthly Income: {formatCurrency(monthlyIncomeAfterTax)}
                  </p>
                  <p className="pt-2 text-gray-700">{careerObj.description}</p>
                </div>
              </div>
              <BarComparisonChart
                title="📊 Annual Career Income Comparison"
                subtitle="Compare gross annual median salary across your three selected careers."
                items={[
                  { label: `⭐ ${careerChoice} (Chosen)`, value: careerObj.medianSalary, color: "bg-violet-600" },
                  { label: comparisonCareer1, value: comp1Obj.medianSalary, color: "bg-indigo-400" },
                  { label: comparisonCareer2, value: comp2Obj.medianSalary, color: "bg-fuchsia-400" }
                ]}
              />
            </>
          )}

          {/* HOUSING TAB */}
          {selectedTab === 'housing' && (
            <>
              <CoachCard
                characterId="finn"
                name="Finn"
                selSkill="Stress Management & Coping"
                accentClass="bg-gradient-to-r from-teal-50 to-emerald-50 border-teal-200"
                message="Housing is usually the biggest bill you'll ever pay—so feeling a little shocked by the numbers is totally normal! Take a deep breath and compare renting vs. buying."
                criticalQuestion={`Right now housing is ${formatCurrency(activeHousingCost)}/month (${Math.round((activeHousingCost / Math.max(1, monthlyIncomeAfterTax)) * 100)}% of your take-home pay). Experts suggest aiming near 30%—how close are you?`}
                reflectionHint="Check the Rent vs. Buy chart below to see the monthly difference in your chosen city."
              />
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-teal-100">
                  <h2 className="text-2xl font-extrabold text-teal-800 mb-4">🏠 Housing Choice</h2>
                  <div className="flex gap-4 mb-4 font-bold text-sm bg-teal-50 p-3 rounded-xl border border-teal-200">
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" checked={homeOwnershipType === 'rent'} onChange={() => setHomeOwnershipType('rent')} /> Rent</label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" checked={homeOwnershipType === 'buy'} onChange={() => setHomeOwnershipType('buy')} /> Buy</label>
                  </div>
                  <SearchableSelectInput label="City" value={cityChoice} onChange={setCityChoice} options={allCities} />
                  <SelectInput label="Bedrooms" value={selectedNumBedrooms} onChange={setSelectedNumBedrooms} options={['1', '2', '3+']} />
                  {homeOwnershipType === 'buy' && (
                    <>
                      <SelectInput label="Home Type" value={housingType} onChange={setHousingType} options={["Condo", "Townhouse", "Detached House"]} />
                      <NumberInput label="Down Payment (%)" value={downPaymentPercentage} onChange={setDownPaymentPercentage} min={5} max={100} step={5} />
                      <NumberInput label="Interest Rate (%)" value={interestRate} onChange={setInterestRate} min={0.5} step={0.1} />
                      <NumberInput label="Amortization (Years)" value={amortizationPeriod} onChange={setAmortizationPeriod} min={5} max={30} />
                    </>
                  )}
                </div>
                <div className="bg-gradient-to-br from-teal-50 to-emerald-100 p-6 rounded-2xl border-2 border-teal-200 space-y-3 text-sm">
                  <h3 className="text-xl font-black text-teal-900 mb-2">{homeOwnershipType === 'rent' ? 'Renting' : 'Ownership'} Summary ({cityChoice})</h3>
                  {homeOwnershipType === 'rent' ? (
                    <>
                      <p><strong>Monthly Rent:</strong> {formatCurrency(estimatedRent)}</p>
                      <p><strong>Utilities:</strong> {formatCurrency(currentCityData.utilities)}</p>
                    </>
                  ) : (
                    <>
                      <p><strong>Est. Property Value:</strong> {formatCurrency(propertyValue)}</p>
                      <p><strong>Monthly Mortgage:</strong> {formatCurrency(monthlyMortgage)}</p>
                      <p><strong>Property Tax + Insurance + Maint.:</strong> {formatCurrency(monthlyPropertyTax + monthlyHomeInsurance + monthlyMaintenance)}</p>
                      <p><strong>Utilities:</strong> {formatCurrency(currentCityData.utilities)}</p>
                      <p className="text-rose-700 font-bold pt-2 border-t border-teal-200">One-Time Closing Costs: {formatCurrency(oneTimeClosingCosts)}</p>
                    </>
                  )}
                  <p className="text-xl font-black text-teal-900 pt-3 border-t-2 border-teal-200">Monthly Housing: {formatCurrency(activeHousingCost)}</p>
                </div>
              </div>
              <BarComparisonChart
                title={`📊 Rent vs. Buy Monthly Cost (${cityChoice})`}
                subtitle="Compares monthly rent + utilities vs. owning + utilities."
                items={[
                  { label: `Rent (${selectedNumBedrooms} BR + Utilities)`, value: totalRentMonthly, color: "bg-teal-500" },
                  { label: `Buy ${housingType} (${selectedNumBedrooms} BR + Utilities)`, value: totalBuyMonthly, color: "bg-emerald-600" },
                  { label: "30% Recommended Income Guideline", value: monthlyIncomeAfterTax * 0.3, color: "bg-amber-400" }
                ]}
              />
            </>
          )}

          {/* TRANSPORTATION TAB */}
          {selectedTab === 'transportation' && (
            <>
              <CoachCard
                characterId="pixel"
                name="Pixel"
                selSkill="Critical & Creative Thinking"
                accentClass="bg-gradient-to-r from-purple-50 to-cyan-50 border-purple-200"
                message="Cars are cool—but the sticker price is just Level 1! Insurance, gas, maintenance, and depreciation are the sneaky boss battles most people forget about."
                criticalQuestion={`Choosing ${transportationMethod === 'vehicle' ? vehicleType : 'Public Transit'} costs ${formatCurrency(activeTransportationCost)}/month. What goal could you fund if you saved the difference?`}
                reflectionHint="Compare the monthly bars below between owning your chosen vehicle and riding public transit."
              />
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-purple-100">
                  <h2 className="text-2xl font-extrabold text-purple-800 mb-4">🚗 Transportation</h2>
                  <div className="flex gap-4 mb-4 font-bold text-sm bg-purple-50 p-3 rounded-xl border border-purple-200">
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" checked={transportationMethod === 'vehicle'} onChange={() => setTransportationMethod('vehicle')} /> Personal Vehicle</label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" checked={transportationMethod === 'public_transport'} onChange={() => setTransportationMethod('public_transport')} /> Public Transit</label>
                  </div>
                  {transportationMethod === 'vehicle' && (
                    <>
                      <SelectInput label="Vehicle" value={vehicleType} onChange={setVehicleType} options={Object.keys(VEHICLE_DATA)} />
                      <NumberInput label="Monthly Distance (km)" value={distanceDriven} onChange={setDistanceDriven} min={0} step={50} />
                    </>
                  )}
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-cyan-100 p-6 rounded-2xl border-2 border-purple-200 space-y-3 text-sm">
                  {transportationMethod === 'vehicle' ? (
                    <>
                      <img src={vehicle.imageUrl} alt={vehicleType} className="w-full h-40 object-cover rounded-xl mb-3 shadow-sm" />
                      <p><strong>Loan Payment (60 mo):</strong> {formatCurrency(monthlyVehicleLoan)}</p>
                      <p><strong>Fuel / Charging:</strong> {formatCurrency(monthlyFuelCost)}</p>
                      <p><strong>Maintenance + Insurance + Depr.:</strong> {formatCurrency(vehicle.maintenanceCost + vehicle.insuranceCost + vehicle.depreciation)}</p>
                    </>
                  ) : (
                    <p><strong>Monthly Public Transit ({cityChoice}):</strong> {formatCurrency(currentCityData.transportation)}</p>
                  )}
                  <p className="text-xl font-black text-purple-900 pt-3 border-t-2 border-purple-200">Monthly Transport: {formatCurrency(activeTransportationCost)}</p>
                </div>
              </div>
              <BarComparisonChart
                title="📊 Monthly Transport Cost Comparison"
                subtitle="See how much a personal vehicle costs compared to public transit in your city."
                items={[
                  { label: "Personal Vehicle (Loan + Fuel + Care)", value: monthlyVehicleTotal, color: "bg-purple-600" },
                  { label: `Public Transit Pass (${cityChoice})`, value: currentCityData.transportation, color: "bg-cyan-500" }
                ]}
              />
            </>
          )}

          {/* VACATION TAB */}
          {selectedTab === 'vacation' && (
            <>
              <CoachCard
                characterId="pixel"
                name="Pixel"
                selSkill="Critical & Creative Thinking"
                accentClass="bg-gradient-to-r from-fuchsia-50 to-indigo-50 border-fuchsia-200"
                message="Rest and adventure matter! Planning ahead—and understanding currency exchange rates—lets you enjoy your trip without coming home stressed about bills."
                criticalQuestion={`1 CAD gets you ${cadToDestRate.toFixed(4)} ${destCurrency} in ${selectedVacationRegion}. Does spending in a foreign currency make it harder to notice how fast money is going?`}
                reflectionHint="Check the bar chart below to compare your chosen trip against other popular regions for the same trip length and group size!"
              />
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-fuchsia-100">
                  <h2 className="text-2xl font-extrabold text-fuchsia-800 mb-4">✈️ Vacation & Exchange Rates</h2>
                  <div className="mb-4 p-3.5 rounded-xl bg-fuchsia-50 border-2 border-fuchsia-200">
                    <p className="text-sm font-bold text-fuchsia-900 mb-2">Do you intend to take this vacation this year?</p>
                    <div className="flex flex-wrap gap-5 text-sm font-bold">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" checked={intendToTakeVacation === true} onChange={() => setIntendToTakeVacation(true)} /> Yes (Add to Budget)
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" checked={intendToTakeVacation === false} onChange={() => setIntendToTakeVacation(false)} /> No (Just Exploring)
                      </label>
                    </div>
                  </div>
                  <SelectInput label="Destination Region" value={selectedVacationRegion} onChange={setSelectedVacationRegion} options={Object.keys(VACATION_COSTS_BY_REGION)} />
                  <NumberInput label="Duration (Days)" value={durationDays} onChange={setDurationDays} min={1} />
                  <NumberInput label="Number of Travelers" value={numPeople} onChange={setNumPeople} min={1} />
                  <NumberInput label={`Discretionary Spending (${destCurrency})`} value={vacationDiscretionaryForeign} onChange={setVacationDiscretionaryForeign} min={0} step={50} />
                </div>

                <div className="bg-gradient-to-br from-fuchsia-50 to-indigo-100 p-6 rounded-2xl border-2 border-fuchsia-200 space-y-3 text-sm">
                  <h3 className="text-xl font-black text-fuchsia-900 mb-2">🌍 Cost & Exchange Rate Breakdown</h3>
                  <p><strong>Home Residence Currency:</strong> {homeCurrency}</p>
                  <p><strong>Destination Currency:</strong> {destCurrency} (1 CAD = {cadToDestRate.toFixed(4)} {destCurrency})</p>
                  <p><strong>Base Trip Cost:</strong> {formatCurrency(vacBaseCad, 'CAD')}</p>
                  <p><strong>Discretionary Currency Purchase ({formatCurrency(vacationDiscretionaryForeign, destCurrency)}):</strong> {formatCurrency(discretionaryCad, 'CAD')}</p>
                  <p className="text-xl font-black text-fuchsia-900 pt-3 border-t-2 border-fuchsia-200">Total Annual Trip: {formatCurrency(totalVacationCad, 'CAD')}</p>
                  <p className={`font-extrabold ${intendToTakeVacation ? 'text-emerald-700' : 'text-gray-500'}`}>
                    Monthly Vacation Savings in Budget: {formatCurrency(monthlyVacationSavingsCad, 'CAD')}/mo
                  </p>
                </div>
              </div>
              <BarComparisonChart
                title="📊 Vacation Region Cost Comparison (Base Trip)"
                subtitle={`Estimated base cost for ${numPeople} traveler(s) for ${durationDays} day(s) in CAD.`}
                items={["Ontario", "United States", "Caribbean Countries", "Europe", "Asia"].map((reg) => {
                  const r = VACATION_COSTS_BY_REGION[reg];
                  const base = (r.transportation + r.accommodation + r.foodDining + r.activitiesEntertainment + r.travelNecessities) * numPeople * numWeeks;
                  return {
                    label: reg === selectedVacationRegion ? `⭐ ${reg} (Selected)` : reg,
                    value: base,
                    color: reg === selectedVacationRegion ? "bg-fuchsia-600" : "bg-indigo-300"
                  };
                })}
              />
            </>
          )}

          {/* INVESTMENT, REGISTERED ACCOUNTS & GROWTH GRAPH TAB */}
          {selectedTab === 'investment' && (
            <>
              <CoachCard
                characterId="zuri"
                name="Zuri"
                selSkill="Positive Motivation & Perseverance"
                accentClass="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200"
                message={`Your active profile is ${activeProfile.emoji} ${activeProfile.title}. Pick a Canadian registered account (like a TFSA, FHSA, RRSP, or RESP) and test how changing your contribution schedule transforms your graph over time!`}
                criticalQuestion={`Putting away ${formatCurrency(contributionAmount)} ${scheduleInfo.label} grows to ${formatCurrency(invFutureValue)} in ${investmentPeriod} years. How much of that total is free "growth" you earned just by staying patient?`}
                reflectionHint="Switch between Weekly, Bi-Weekly, Monthly, and Yearly schedules—or slide the Years horizon up—to watch the orange growth area expand way past the indigo contributions!"
              />

              {/* Registered Account Selector Cards */}
              <div className="mb-6">
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-orange-900 mb-2">🇨🇦 Choose a Registered Account (Educational Wrapper)</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  {Object.entries(REGISTERED_ACCOUNTS).map(([code, acct]) => {
                    const active = selectedRegisteredAccount === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setSelectedRegisteredAccount(code)}
                        className={`text-left p-3 rounded-2xl border-2 transition ${
                          active
                            ? 'bg-gradient-to-br from-orange-50 to-amber-100 border-orange-500 shadow-md ring-2 ring-orange-300'
                            : 'bg-slate-50 border-slate-200 hover:border-orange-300'
                        }`}
                      >
                        <div className="font-black text-sm text-gray-900">{acct.emoji} {code}</div>
                        <div className="text-[11px] font-semibold text-gray-600 leading-tight mt-0.5">{acct.bestFor}</div>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <strong className="text-amber-950">{activeAccount.emoji} {activeAccount.fullName} ({selectedRegisteredAccount}):</strong>{' '}
                    <span className="text-gray-800">{activeAccount.taxRule}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTab(activeAccount.tabLink)}
                    className="font-bold text-indigo-700 underline hover:text-indigo-900 shrink-0"
                  >
                    {activeAccount.tabLabel} →
                  </button>
                </div>
              </div>

              <div className="grid lg:grid-cols-5 gap-6">
                <div className="lg:col-span-2 bg-slate-50/80 p-5 rounded-2xl border border-orange-100">
                  <h2 className="text-xl font-extrabold text-orange-700 mb-3">📈 Investment Calculator</h2>
                  <div className="mb-3 p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-bold text-orange-900 flex items-center justify-between gap-2">
                    <span>Profile: {activeProfile.emoji} {activeProfile.title}</span>
                    <button type="button" onClick={() => setSelectedTab('profile')} className="underline hover:text-orange-700">
                      Change Quiz
                    </button>
                  </div>
                  <SelectInput label="Investment Type" value={investmentType} onChange={setInvestmentType} options={Object.keys(INVESTMENT_TYPES)} />
                  <NumberInput label="Starting Amount (Initial)" value={initialInvestment} onChange={setInitialInvestment} min={0} step={100} currency />
                  <SelectInput label="Contribution Schedule" value={contributionSchedule} onChange={setContributionSchedule} options={Object.keys(CONTRIBUTION_SCHEDULES)} />
                  <NumberInput label={`Contribution (${scheduleInfo.label})`} value={contributionAmount} onChange={setContributionAmount} min={0} step={25} currency />
                  <div className="mb-4">
                    <label className="block text-gray-800 text-sm font-bold mb-1">
                      Time Horizon: <span className="text-orange-700">{investmentPeriod} years</span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={40}
                      value={investmentPeriod}
                      onChange={(e) => setInvestmentPeriod(Number(e.target.value))}
                      className="w-full accent-orange-500 cursor-pointer"
                    />
                  </div>
                  <hr className="my-4 border-orange-200" />
                  <NumberInput label="Short-Term Savings Goal" value={goalAmount} onChange={setGoalAmount} min={0} step={100} currency />
                  <NumberInput label="Current Savings" value={currentSavings} onChange={setCurrentSavings} min={0} step={100} currency />
                </div>

                <div className="lg:col-span-3 space-y-4">
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-2xl bg-indigo-50 border-2 border-indigo-200">
                      <div className="text-[11px] uppercase font-extrabold text-indigo-700">Total Put In</div>
                      <div className="text-xl font-black text-indigo-950 mt-0.5">{formatCurrency(investmentSeries[investmentSeries.length - 1].contributed)}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
                      <div className="text-[11px] uppercase font-extrabold text-emerald-700">Growth Earned</div>
                      <div className="text-xl font-black text-emerald-950 mt-0.5">
                        {formatCurrency(invFutureValue - investmentSeries[investmentSeries.length - 1].contributed)}
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-orange-100 border-2 border-orange-300">
                      <div className="text-[11px] uppercase font-extrabold text-orange-800">{investmentPeriod}-Year Value</div>
                      <div className="text-xl font-black text-orange-950 mt-0.5">{formatCurrency(invFutureValue)}</div>
                    </div>
                  </div>

                  <InvestmentGrowthChart series={investmentSeries} />

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs flex flex-wrap justify-between gap-2 font-semibold text-gray-700">
                    <span>Avg. Historical Return: <strong>{(INVESTMENT_TYPES[investmentType].averageReturn * 100).toFixed(1)}%/yr</strong></span>
                    <span>Budget Equivalent: <strong>{formatCurrency(monthlyContribution)}/mo</strong></span>
                    <span>Time to {formatCurrency(goalAmount)} Goal: <strong>{monthsToGoal === Infinity ? 'N/A' : `${monthsToGoal} mo`}</strong></span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* MONTHLY BUDGET TAB */}
          {selectedTab === 'budget' && (
            <>
              <CoachCard
                characterId="finn"
                name="Finn"
                selSkill="Identification & Management of Emotions"
                accentClass={monthlyBudgetBalance >= 0
                  ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200'
                  : 'bg-gradient-to-r from-rose-50 to-orange-50 border-rose-200'}
                message={monthlyBudgetBalance >= 0
                  ? `Awesome work! You have a monthly surplus of ${formatCurrency(monthlyBudgetBalance)}. Notice how calm and confident it feels when your plan leaves breathing room for surprises.`
                  : `Whoa—your plan has a monthly deficit of ${formatCurrency(Math.abs(monthlyBudgetBalance))}. No panic and no shame! A simulator is the safest place to spot this and adjust your choices.`}
                criticalQuestion={monthlyBudgetBalance >= 0
                  ? "What's the smartest thing to do with your leftover surplus: boost your TFSA/FHSA, save for an emergency, or add a small fun reward?"
                  : "Which single change across Housing, Transport, Vacation, or Investing feels fairest to bring your budget back to zero or positive?"}
                reflectionHint="Check the bar chart below to spot your biggest monthly expense at a glance!"
              />
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-2xl font-extrabold text-indigo-900">💰 Monthly Budget Planner — {cityChoice}</h2>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200">
                    {activeProfile.emoji} {activeProfile.title} • {activeAccount.emoji} {selectedRegisteredAccount}
                  </span>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50 to-cyan-50 border-2 border-indigo-200">
                    <div className="text-xs uppercase font-extrabold text-indigo-700">Net Monthly Income</div>
                    <div className="text-2xl font-black text-indigo-950 mt-1">{formatCurrency(monthlyIncomeAfterTax)}</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 border-2 border-slate-200">
                    <div className="text-xs uppercase font-extrabold text-slate-600">Total Monthly Expenses</div>
                    <div className="text-2xl font-black text-slate-900 mt-1">{formatCurrency(totalMonthlyExpenses)}</div>
                  </div>
                  <div className={`p-5 rounded-2xl border-2 ${monthlyBudgetBalance >= 0 ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-rose-50 border-rose-300 text-rose-950'}`}>
                    <div className="text-xs uppercase font-extrabold">{monthlyBudgetBalance >= 0 ? 'Monthly Surplus 🎉' : 'Monthly Deficit ⚠️'}</div>
                    <div className="text-2xl font-black mt-1">{formatCurrency(monthlyBudgetBalance)}</div>
                  </div>
                </div>

                <BarComparisonChart
                  title="📊 Where Does Your Monthly Money Go?"
                  subtitle="Every category updates automatically from your other tabs."
                  items={[
                    { label: `🏠 Housing (${homeOwnershipType === 'rent' ? 'Rent' : 'Own'})`, value: activeHousingCost, color: "bg-teal-500" },
                    { label: "🚗 Transportation", value: activeTransportationCost, color: "bg-purple-500" },
                    { label: "🛒 Groceries", value: foodExpense, color: "bg-cyan-500" },
                    { label: "🎮 Fun & Miscellaneous", value: entertainmentExpense + otherExpense, color: "bg-pink-500" },
                    { label: `📈 Investing (${selectedRegisteredAccount})`, value: monthlyContribution, color: "bg-orange-500" },
                    { label: "✈️ Vacation Savings", value: monthlyVacationSavingsCad, color: "bg-fuchsia-500" }
                  ]}
                />

                <table className="w-full text-sm border-2 border-indigo-100 rounded-2xl overflow-hidden shadow-sm">
                  <tbody className="divide-y divide-indigo-100 bg-white">
                    <tr className="hover:bg-indigo-50/40"><td className="p-3.5 font-semibold">🏠 Housing ({homeOwnershipType === 'rent' ? 'Rent' : 'Own'} + Utilities in {cityChoice})</td><td className="p-3.5 text-right font-bold">{formatCurrency(activeHousingCost)}</td></tr>
                    <tr className="hover:bg-indigo-50/40"><td className="p-3.5 font-semibold">🚗 Transportation ({transportationMethod === 'vehicle' ? vehicleType : 'Public Transit'})</td><td className="p-3.5 text-right font-bold">{formatCurrency(activeTransportationCost)}</td></tr>
                    <tr className="hover:bg-indigo-50/40"><td className="p-3.5 font-semibold">🛒 Groceries ({cityChoice})</td><td className="p-3.5 text-right font-bold">{formatCurrency(foodExpense)}</td></tr>
                    <tr className="hover:bg-indigo-50/40"><td className="p-3.5 font-semibold">🎮 Entertainment & Miscellaneous</td><td className="p-3.5 text-right font-bold">{formatCurrency(entertainmentExpense + otherExpense)}</td></tr>
                    <tr className="hover:bg-indigo-50/40"><td className="p-3.5 font-semibold">📈 Investing — {selectedRegisteredAccount} ({contributionSchedule})</td><td className="p-3.5 text-right font-bold">{formatCurrency(monthlyContribution)}</td></tr>
                    <tr className="hover:bg-indigo-50/40"><td className="p-3.5 font-semibold">✈️ Vacation Savings ({intendToTakeVacation ? selectedVacationRegion : 'Not Selected'})</td><td className="p-3.5 text-right font-bold">{formatCurrency(monthlyVacationSavingsCad)}</td></tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
