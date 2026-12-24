import React, { useState, useEffect, useCallback, useMemo } from 'react';

// ==========================================
// DATA SETS (Cities, Housing, Careers, Vehicles, Education)
// ==========================================

const CANADIAN_CITIES = [
  "St. John's", "Charlottetown", "Halifax", "Fredericton", "Montreal", "Quebec City",
  "Toronto", "Ottawa", "Ontario (General)", "Winnipeg", "Regina", "Saskatoon",
  "Calgary", "Edmonton", "Vancouver", "Victoria", "Whitehorse", "Yellowknife", "Iqaluit"
];

const HOME_MARKET_DATA = {
  // Canadian Cities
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

  // US Cities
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
      description: existing ? existing.description : "Career path included in the Financial Literacy Hub simulator."
    };
  }
  return newCareersData;
};

const CAREER_DATA = parseUserCareers(USER_PROVIDED_CAREER_STRING, ORIGINAL_CAREER_DATA);

const VEHICLE_DATA = {
  "Compact Sedan (e.g., Honda Civic)": { purchasePrice: 25000, fuelEfficiency: 7.5, maintenanceCost: 50, insuranceCost: 100, depreciation: 200, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/ADD8E6/000?text=Honda+Civic" },
  "Mid-size SUV (e.g., Toyota RAV4)": { purchasePrice: 35000, fuelEfficiency: 10.0, maintenanceCost: 70, insuranceCost: 120, depreciation: 250, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/90EE90/000?text=Toyota+RAV4" },
  "Electric Vehicle (e.g., Tesla Model 3)": { purchasePrice: 45000, fuelEfficiency: 0, maintenanceCost: 40, insuranceCost: 130, depreciation: 300, fuelType: 'Electric', imageUrl: "https://placehold.co/300x200/ADD8E6/000?text=Tesla+Model+3" },
  "Hybrid Car (e.g., Toyota Prius)": { purchasePrice: 30000, fuelEfficiency: 5.0, maintenanceCost: 60, insuranceCost: 110, depreciation: 220, fuelType: 'Hybrid', imageUrl: "https://placehold.co/300x200/90EE90/000?text=Toyota+Prius" },
  "Motorcycle (e.g., Harley-Davidson)": { purchasePrice: 10000, fuelEfficiency: 4.0, maintenanceCost: 30, insuranceCost: 80, depreciation: 100, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/F08080/000?text=Motorcycle" },
  "Luxury Sedan (e.g., Mercedes-Benz C-Class)": { purchasePrice: 55000, fuelEfficiency: 9.0, maintenanceCost: 120, insuranceCost: 180, depreciation: 400, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/DDA0DD/000?text=Mercedes+C-Class" },
  "Sports Car (e.g., Chevrolet Corvette)": { purchasePrice: 80000, fuelEfficiency: 12.0, maintenanceCost: 200, insuranceCost: 300, depreciation: 600, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/FFD700/000?text=Chevy+Corvette" },
  "Full-size Pickup (e.g., Ford F-150)": { purchasePrice: 60000, fuelEfficiency: 13.0, maintenanceCost: 100, insuranceCost: 150, depreciation: 450, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/B0E0E6/000?text=Ford+F-150" },
  "Minivan (e.g., Chrysler Pacifica)": { purchasePrice: 40000, fuelEfficiency: 11.0, maintenanceCost: 80, insuranceCost: 130, depreciation: 300, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/D3D3D3/000?text=Chrysler+Pacifica" },
  "Compact Crossover (e.g., Nissan Rogue)": { purchasePrice: 30000, fuelEfficiency: 8.5, maintenanceCost: 60, insuranceCost: 110, depreciation: 220, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/FFC0CB/000?text=Nissan+Rogue" },
  "Performance Sedan (e.g., BMW M3)": { purchasePrice: 75000, fuelEfficiency: 11.5, maintenanceCost: 180, insuranceCost: 250, depreciation: 550, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/A52A2A/FFF?text=BMW+M3" },
  "Electric SUV (e.g., Hyundai Ioniq 5)": { purchasePrice: 50000, fuelEfficiency: 0, maintenanceCost: 50, insuranceCost: 140, depreciation: 350, fuelType: 'Electric', imageUrl: "https://placehold.co/300x200/DDA0DD/000?text=Hyundai+Ioniq+5" },
  "Luxury SUV (e.g., Lexus RX)": { purchasePrice: 70000, fuelEfficiency: 10.5, maintenanceCost: 150, insuranceCost: 200, depreciation: 500, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/2F4F4F/FFF?text=Lexus+RX" },
  "Premium Sedan (e.g., Acura TLX)": { purchasePrice: 45000, fuelEfficiency: 8.0, maintenanceCost: 90, insuranceCost: 140, depreciation: 320, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/4682B4/000?text=Acura+TLX" },
  "Large SUV (e.g., Cadillac Escalade)": { purchasePrice: 90000, fuelEfficiency: 15.0, maintenanceCost: 200, insuranceCost: 280, depreciation: 700, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/6A5ACD/FFF?text=Cadillac+Escalade" },
  "Compact Hatchback (e.g., Volkswagen Golf)": { purchasePrice: 28000, fuelEfficiency: 7.0, maintenanceCost: 45, insuranceCost: 95, depreciation: 180, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/778899/FFF?text=VW+Golf" },
  "Off-road SUV (e.g., Jeep Wrangler)": { purchasePrice: 50000, fuelEfficiency: 14.0, maintenanceCost: 110, insuranceCost: 160, depreciation: 380, fuelType: 'Gasoline', imageUrl: "https://placehold.co/300x200/B8860B/FFF?text=Jeep+Wrangler" },
  "Luxury Electric Sedan (e.g., Porsche Taycan)": { purchasePrice: 100000, fuelEfficiency: 0, maintenanceCost: 100, insuranceCost: 350, depreciation: 800, fuelType: 'Electric', imageUrl: "https://placehold.co/300x200/00008B/FFF?text=Porsche+Taycan" },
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

// Vacation costs (weekly per person in CAD base) + local currency code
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

// Fallback FX rates expressed as "1 CAD = X target currency"
const FALLBACK_FX_FROM_CAD = {
  CAD: 1.0,
  USD: 0.72,
  EUR: 0.67,
  GBP: 0.57,
  JPY: 110.5,
  MXN: 14.5,
  CRC: 365.0,
  BRL: 4.15,
  AED: 2.65,
  ZAR: 13.1,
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
// REUSABLE FIXED SEARCHABLE SELECT (SHOWS ALL CITIES)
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
      <label className="block text-gray-700 text-sm font-bold mb-2">{label}:</label>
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
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
      />
      {isOpen && (
        <ul className="absolute z-20 w-full bg-white border border-gray-300 rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg">
          {filteredOptions.length > 0 ? filteredOptions.map((option) => (
            <li
              key={option}
              className={`px-3 py-2 cursor-pointer text-sm ${option === value ? 'bg-blue-50 font-semibold text-blue-700' : 'hover:bg-gray-100'}`}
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
    <label className="block text-gray-700 text-sm font-bold mb-1">
      {label}{currency ? ' ($)' : ''}:
    </label>
    <input
      type="number"
      value={value === undefined || value === null ? '' : value}
      onChange={(e) => onChange(Number(e.target.value || 0))}
      min={min}
      max={max}
      step={step}
      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
    />
  </div>
);

const SelectInput = ({ label, value, onChange, options }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-bold mb-1">{label}:</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

const TabButton = ({ label, onClick, active }) => (
  <button
    onClick={onClick}
    className={`py-2 px-4 rounded-full font-semibold text-sm transition duration-200 ${
      active ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
    }`}
  >
    {label}
  </button>
);

// ==========================================
// MAIN APP COMPONENT
// ==========================================

export default function App() {
  const [selectedTab, setSelectedTab] = useState('education');
  const [fxRatesFromCad, setFxRatesFromCad] = useState(FALLBACK_FX_FROM_CAD);
  const [fxStatus, setFxStatus] = useState('offline'); // 'live' | 'offline'

  // Shared City / Tax State
  const allCities = useMemo(() => Object.keys(HOME_MARKET_DATA).sort(), []);
  const [cityChoice, setCityChoice] = useState('Charlottetown');
  const currentCityData = HOME_MARKET_DATA[cityChoice] || HOME_MARKET_DATA["Ontario (General)"];
  const homeCurrency = getHomeCurrencyForCity(cityChoice);
  const appliedTaxRate = getTaxRateForCity(cityChoice);

  // Education State (with Postgraduate preserved)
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
  const [housingType, setHousingType