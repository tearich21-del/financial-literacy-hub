import React, { useState, useMemo, useEffect } from 'react';

// --- DATASETS & CONSTANTS ---
const CITIES = {
  Toronto: { rent1Bed: 2300, utilities: 150, transportation: 156, taxRate: 0.25, landTransferTaxRate: 0.02 },
  Vancouver: { rent1Bed: 2450, utilities: 135, transportation: 140, taxRate: 0.24, landTransferTaxRate: 0.018 },
  Montreal: { rent1Bed: 1600, utilities: 110, transportation: 94, taxRate: 0.28, landTransferTaxRate: 0.015 },
  Calgary: { rent1Bed: 1750, utilities: 165, transportation: 115, taxRate: 0.21, landTransferTaxRate: 0.0 },
  Ottawa: { rent1Bed: 1950, utilities: 140, transportation: 125, taxRate: 0.25, landTransferTaxRate: 0.015 },
  Halifax: { rent1Bed: 1800, utilities: 170, transportation: 90, taxRate: 0.27, landTransferTaxRate: 0.015 },
};

const CAREER_DATA = {
  'Software Developer': { medianSalary: 85000, education: 'Bachelor Degree', outlook: 'High Demand' },
  'Registered Nurse': { medianSalary: 78000, education: 'Bachelor Degree', outlook: 'Very High Demand' },
  'High School Teacher': { medianSalary: 72000, education: 'Bachelor + B.Ed', outlook: 'Moderate Demand' },
  'Marketing Manager': { medianSalary: 75000, education: 'Bachelor Degree', outlook: 'Moderate Demand' },
  'Electrician / Skilled Trade': { medianSalary: 68000, education: 'Apprenticeship / College', outlook: 'High Demand' },
  'Social Worker': { medianSalary: 62000, education: 'Bachelor / Master Degree', outlook: 'High Demand' },
  'Financial Analyst': { medianSalary: 80000, education: 'Bachelor Degree', outlook: 'High Demand' },
  'Graphic Designer': { medianSalary: 52000, education: 'Diploma / Bachelor Degree', outlook: 'Moderate Demand' },
};

const VEHICLE_DATA = {
  'Compact Sedan (Honda Civic)': { purchasePrice: 28000, fuelEfficiency: 7.0, maintenanceCost: 60, insuranceCost: 140, fuelType: 'Gas' },
  'Midsize SUV (Toyota RAV4)': { purchasePrice: 36000, fuelEfficiency: 8.5, maintenanceCost: 75, insuranceCost: 165, fuelType: 'Gas' },
  'Electric Vehicle (Tesla Model 3)': { purchasePrice: 53000, fuelEfficiency: 18.0, maintenanceCost: 35, insuranceCost: 180, fuelType: 'Electric' },
  'Public Transit Only': { purchasePrice: 0, fuelEfficiency: 0, maintenanceCost: 0, insuranceCost: 0, fuelType: 'N/A' },
};

const HOUSING_TYPES = {
  'Condo / Apartment': { maintenanceFactor: 0.005, insuranceMonthly: 45 },
  'Townhouse': { maintenanceFactor: 0.008, insuranceMonthly: 75 },
  'Single Family Home': { maintenanceFactor: 0.012, insuranceMonthly: 120 },
};

const EDUCATION_PROGRAMS = {
  University: {
    Undergraduate: [
      { name: 'Bachelor of Arts (General)', tuitionPerYear: 7500, years: 4 },
      { name: 'Bachelor of Science (Computer Science)', tuitionPerYear: 11000, years: 4 },
      { name: 'Bachelor of Engineering', tuitionPerYear: 13500, years: 4 },
      { name: 'Bachelor of Commerce / Business', tuitionPerYear: 10500, years: 4 },
      { name: 'Bachelor of Nursing', tuitionPerYear: 8500, years: 4 },
    ],
    Postgraduate: [
      { name: 'Master of Business Administration (MBA)', tuitionPerYear: 24000, years: 2 },
      { name: 'Master of Science / Engineering', tuitionPerYear: 12000, years: 2 },
      { name: 'Law School (J.D.)', tuitionPerYear: 21000, years: 3 },
    ],
  },
  College: [
    { name: 'Diploma in Information Technology', tuitionPerYear: 4500, years: 2 },
    { name: 'Diploma in Graphic Design', tuitionPerYear: 4200, years: 2 },
    { name: 'Diploma in Business Administration', tuitionPerYear: 4000, years: 2 },
    { name: 'Practical Nursing Diploma', tuitionPerYear: 5500, years: 2 },
  ],
  Trades: [
    { name: 'Electrical Apprenticeship Program', tuitionPerYear: 2800, years: 4 },
    { name: 'Plumbing Techniques Certification', tuitionPerYear: 3200, years: 1 },
    { name: 'Automotive Service Technician', tuitionPerYear: 3000, years: 2 },
  ],
};

const INVESTMENT_TYPES = {
  'High-Interest Savings Account (HISA)': { averageReturn: 0.025, risk: 'Very Low' },
  'Government / Corporate Bonds': { averageReturn: 0.045, risk: 'Low' },
  'Balanced Index Portfolio (ETFs)': { averageReturn: 0.065, risk: 'Moderate' },
  'Stock Market Index (S&P 500)': { averageReturn: 0.085, risk: 'Moderate-High' },
  'Growth / Aggressive Tech Stocks': { averageReturn: 0.110, risk: 'High' },
};

const VACATION_REGIONS = {
  'Ontario / Local Getaway': { baseCostPerDay: 180, transportBase: 200 },
  'Canadian Coast-to-Coast': { baseCostPerDay: 280, transportBase: 650 },
  'US City Escape (NYC / LA)': { baseCostPerDay: 350, transportBase: 500 },
  'European Explorer': { baseCostPerDay: 320, transportBase: 1100 },
  'Caribbean Resort': { baseCostPerDay: 260, transportBase: 700 },
  'Asia Adventure': { baseCostPerDay: 220, transportBase: 1400 },
};

export default function FinancialLiteracyHub() {
  const [activeTab, setActiveTab] = useState('survey');

  // --- LIVE DATA STATE ---
  const [liveData, setLiveData] = useState({
    cadToUsd: 0.72,
    mortgageRate: null,
    updatedAt: null,
    status: 'loading', // 'loading' | 'live' | 'fallback'
  });

  // --- GLOBAL USER SELECTIONS ---
  const [cityChoice, setCityChoice] = useState('Toronto');
  const [careerChoice, setCareerChoice] = useState('Software Developer');

  // 1. Survey State
  const [surveyAnswers, setSurveyAnswers] = useState({ q1: 2, q2: 2, q3: 2, q4: 2 });

  // 2. Education State
  const [selectedPathway, setSelectedPathway] = useState('University');
  const [selectedProgram, setSelectedProgram] = useState(EDUCATION_PROGRAMS.University.Undergraduate[0].name);
  const [includePostgrad, setIncludePostgrad] = useState(false);
  const [selectedPostgrad, setSelectedPostgrad] = useState(EDUCATION_PROGRAMS.University.Postgraduate[0].name);
  const [livingArrangement, setLivingArrangement] = useState('Residence');

  // 3. Transportation State
  const [transportMethod, setTransportMethod] = useState('vehicle');
  const [vehicleType, setVehicleType] = useState('Compact Sedan (Honda Civic)');
  const [annualDistanceKm, setAnnualDistanceKm] = useState(15000);

  // 4. Housing State
  const [housingOwnership, setHousingOwnership] = useState('rent');
  const [housingType, setHousingType] = useState('Condo / Apartment');
  const [bedrooms, setBedrooms] = useState(1);
  const [propertyValue, setPropertyValue] = useState(550000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(15);
  const [mortgageRate, setMortgageRate] = useState(5.2);

  // 5. Vacation State
  const [vacationRegion, setVacationRegion] = useState('Ontario / Local Getaway');
  const [vacationDays, setVacationDays] = useState(7);
  const [vacationTravelers, setVacationTravelers] = useState(1);
  const [vacationSaveMonths, setVacationSaveMonths] = useState(12);
  const [discretionaryBudget, setDiscretionaryBudget] = useState(300);

  // 6. Investment State
  const [initialInvestment, setInitialInvestment] = useState(2000);
  const [monthlyInvestment, setMonthlyInvestment] = useState(250);
  const [investmentYears, setInvestmentYears] = useState(10);
  const [investmentType, setInvestmentType] = useState('Balanced Index Portfolio (ETFs)');

  // 7. Career Comparison State
  const [compCareer1, setCompCareer1] = useState('Registered Nurse');
  const [compCareer2, setCompCareer2] = useState('Electrician / Skilled Trade');

  // --- FETCH LIVE DATA ON LOAD ---
  useEffect(() => {
    fetch('/api/live-data')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        setLiveData({
          cadToUsd: data.cadToUsd || 0.72,
          mortgageRate: data.mortgageRate || null,
          updatedAt: data.updatedAt || null,
          status: 'live',
        });
        if (data.mortgageRate) {
          setMortgageRate(Number(data.mortgageRate.toFixed(1)));
        }
      })
      .catch(() => {
        setLiveData((prev) => ({ ...prev, status: 'fallback' }));
      });
  }, []);

  // --- COMPUTED CALCULATIONS ---
  const cityData = CITIES[cityChoice];
  const career = CAREER_DATA[careerChoice];

  const grossMonthlyIncome = career.medianSalary / 12;
  const netMonthlyIncome = grossMonthlyIncome * (1 - cityData.taxRate);

  const educationCostDetails = useMemo(() => {
    let tuitionAnnual = 7500;
    let years = 4;

    if (selectedPathway === 'University') {
      const ug = EDUCATION_PROGRAMS.University.Undergraduate.find((p) => p.name === selectedProgram);
      if (ug) {
        tuitionAnnual = ug.tuitionPerYear;
        years = ug.years;
      }
      if (includePostgrad) {
        const pg = EDUCATION_PROGRAMS.University.Postgraduate.find((p) => p.name === selectedPostgrad);
        if (pg) {
          tuitionAnnual = (tuitionAnnual * years + pg.tuitionPerYear * pg.years) / (years + pg.years);
          years += pg.years;
        }
      }
    } else if (selectedPathway === 'College') {
      const col = EDUCATION_PROGRAMS.College.find((p) => p.name === selectedProgram);
      if (col) {
        tuitionAnnual = col.tuitionPerYear;
        years = col.years;
      }
    } else {
      const trd = EDUCATION_PROGRAMS.Trades.find((p) => p.name === selectedProgram);
      if (trd) {
        tuitionAnnual = trd.tuitionPerYear;
        years = trd.years;
      }
    }

    const livingMonthly =
      livingArrangement === 'At Home'
        ? 250
        : livingArrangement === 'Residence'
        ? 1250
        : cityData.rent1Bed + cityData.utilities;
    const totalTuition = tuitionAnnual * years;
    const totalBooks = 1800 * years;
    const totalLiving = livingMonthly * 12 * years;
    const grandTotal = totalTuition + totalBooks + totalLiving;

    return { totalTuition, totalBooks, totalLiving, grandTotal, years, livingMonthly };
  }, [selectedPathway, selectedProgram, includePostgrad, selectedPostgrad, livingArrangement, cityData]);

  const transportationCostMonthly = useMemo(() => {
    if (transportMethod === 'transit') return cityData.transportation;
    const v = VEHICLE_DATA[vehicleType];
    const monthlyFinance = v.purchasePrice / 60;
    const gasPrice = 1.6;
    const monthlyFuel =
      (annualDistanceKm / 12 / 100) * v.fuelEfficiency * (v.fuelType === 'Electric' ? 0.35 : gasPrice);
    return monthlyFinance + monthlyFuel + v.maintenanceCost + v.insuranceCost;
  }, [transportMethod, vehicleType, annualDistanceKm, cityData]);

  const housingCostMonthly = useMemo(() => {
    if (housingOwnership === 'rent') {
      const bedroomMultiplier = bedrooms === 1 ? 1 : bedrooms === 2 ? 1.3 : 1.6;
      return cityData.rent1Bed * bedroomMultiplier + cityData.utilities;
    } else {
      const loanAmount = propertyValue * (1 - downPaymentPercent / 100);
      const monthlyRate = mortgageRate / 100 / 12;
      const totalPayments = 25 * 12;
      const mortgagePayment =
        (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
        (Math.pow(1 + monthlyRate, totalPayments) - 1);

      const propTaxMonthly = (propertyValue * 0.01) / 12;
      const hType = HOUSING_TYPES[housingType];
      const maintenanceMonthly = (propertyValue * hType.maintenanceFactor) / 12;
      return mortgagePayment + propTaxMonthly + maintenanceMonthly + hType.insuranceMonthly + cityData.utilities;
    }
  }, [housingOwnership, bedrooms, propertyValue, downPaymentPercent, mortgageRate, housingType, cityData]);

  const vacationCalculations = useMemo(() => {
    const v = VACATION_REGIONS[vacationRegion];
    const lodgingAndFood = v.baseCostPerDay * vacationDays * vacationTravelers;
    const transportTotal = v.transportBase * vacationTravelers;
    const total = lodgingAndFood + transportTotal + discretionaryBudget;
    const monthlySave = total / Math.max(1, vacationSaveMonths);
    return { lodgingAndFood, transportTotal, total, monthlySave };
  }, [vacationRegion, vacationDays, vacationTravelers, discretionaryBudget, vacationSaveMonths]);

  const investmentProjection = useMemo(() => {
    const r = INVESTMENT_TYPES[investmentType].averageReturn;
    let balance = initialInvestment;
    const yearlyPoints = [];
    for (let yr = 1; yr <= investmentYears; yr++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + r / 12) + monthlyInvestment;
      }
      yearlyPoints.push({ year: yr, value: balance });
    }
    return { finalBalance: balance, yearlyPoints };
  }, [initialInvestment, monthlyInvestment, investmentYears, investmentType]);

  // Fixed monthly expenses total (Groceries $350 + Misc $150)
  const monthlyExpensesTotal =
    housingCostMonthly +
    transportationCostMonthly +
    350 +
    150 +
    vacationCalculations.monthlySave +
    monthlyInvestment;
  const monthlySurplus = netMonthlyIncome - monthlyExpensesTotal;

  const surveyScore = surveyAnswers.q1 + surveyAnswers.q2 + surveyAnswers.q3 + surveyAnswers.q4;
  const personalityResult = useMemo(() => {
    if (surveyScore <= 6)
      return {
        name: 'Cautious Accumulator',
        description: 'You prioritize safety, low debt, and predictable guaranteed returns. You value strong safety nets.',
      };
    if (surveyScore <= 10)
      return {
        name: 'Balanced Strategist',
        description: 'You strike a clear equilibrium between long-term growth and short-term enjoyment. Highly adaptable.',
      };
    return {
      name: 'Ambitious Growth Seeker',
      description: 'You are comfortable taking calculated risks for higher equity returns and aggressive wealth acceleration.',
    };
  }, [surveyScore]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-indigo-900 text-white p-6 shadow-md print:hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold tracking-wide">Financial Literacy Hub</h1>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  liveData.status === 'live'
                    ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                    : 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                }`}
              >
                {liveData.status === 'live'
                  ? `Live Data Connected (1 CAD = $${liveData.cadToUsd.toFixed(2)} USD)`
                  : 'Using Standard Benchmarks'}
              </span>
            </div>
            <p className="text-indigo-200 text-sm">Interactive Career, Living & Wealth Simulator for Students</p>
          </div>
          <div className="flex items-center gap-4 bg-indigo-800/80 px-4 py-2 rounded-lg border border-indigo-700">
            <div>
              <label className="text-xs text-indigo-300 block">Primary Location</label>
              <select
                value={cityChoice}
                onChange={(e) => setCityChoice(e.target.value)}
                className="bg-indigo-950 text-white text-sm rounded px-2 py-1 border border-indigo-600 focus:outline-none"
              >
                {Object.keys(CITIES).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-indigo-300 block">Target Career</label>
              <select
                value={careerChoice}
                onChange={(e) => setCareerChoice(e.target.value)}
                className="bg-indigo-950 text-white text-sm rounded px-2 py-1 border border-indigo-600 focus:outline-none"
              >
                {Object.keys(CAREER_DATA).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm print:hidden">
        <div className="max-w-7xl mx-auto flex overflow-x-auto text-sm font-medium text-slate-600">
          {[
            { id: 'survey', label: '1. Personality' },
            { id: 'education', label: '2. Education' },
            { id: 'transportation', label: '3. Transport' },
            { id: 'housing', label: '4. Housing' },
            { id: 'vacation', label: '5. Vacation' },
            { id: 'investment', label: '6. Investments' },
            { id: 'budget', label: '7. Monthly Budget' },
            { id: 'careers', label: '8. Career Matrix' },
            { id: 'summary', label: '9. Printable Summary' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-indigo-600 text-indigo-600 font-semibold bg-indigo-50/50'
                  : 'border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Body Content */}
      <main className="max-w-7xl mx-auto p-4 md:p-6">
        {/* TAB 1: SURVEY */}
        {activeTab === 'survey' && (
          <div className="space-y-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Financial Personality Assessment</h2>
            <p className="text-slate-600 text-sm">Discover how your mindset impacts your spending, savings, and investment risk profiles.</p>
            <hr />
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { id: 'q1', text: 'When you receive unexpected money (e.g., bonus or gift), what is your first instinct?', opts: ['Save 100% in bank account', 'Save half, spend half', 'Invest in stocks/growth', 'Treat yourself immediately'] },
                { id: 'q2', text: 'How do you react to market fluctuations or investment value dropping 10%?', opts: ['Sell immediately to stop loss', 'Feel anxious, wait it out', 'View it as a buying opportunity', 'Ignore it completely'] },
                { id: 'q3', text: 'What is your view on student loans or debt?', opts: ['Avoid all debt at any cost', 'Manageable if interest is low', 'Necessary leverage for high future returns', "Don't mind debt if monthly payments are low"] },
                { id: 'q4', text: 'When planning a major purchase or vacation, you:', opts: ['Save up total amount before buying', 'Set a strict monthly allocation', 'Put it on credit card & pay over time', 'Impulse buy if balance allows'] },
              ].map((q, idx) => (
                <div key={q.id} className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <p className="font-medium text-slate-800 text-sm mb-3">{idx + 1}. {q.text}</p>
                  <div className="space-y-2">
                    {q.opts.map((opt, val) => (
                      <label key={val} className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                        <input
                          type="radio"
                          name={q.id}
                          checked={surveyAnswers[q.id] === val + 1}
                          onChange={() => setSurveyAnswers((prev) => ({ ...prev, [q.id]: val + 1 }))}
                          className="text-indigo-600 focus:ring-indigo-500"
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
              <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">Your Financial Profile Result</span>
              <h3 className="text-lg font-bold text-indigo-900 mt-1">{personalityResult.name}</h3>
              <p className="text-sm text-indigo-800 mt-1">{personalityResult.description}</p>
            </div>
          </div>
        )}

        {/* TAB 2: EDUCATION */}
        {activeTab === 'education' && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Education Pathway Simulator</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Education Track</label>
                  <select
                    value={selectedPathway}
                    onChange={(e) => {
                      setSelectedPathway(e.target.value);
                      if (e.target.value === 'University') setSelectedProgram(EDUCATION_PROGRAMS.University.Undergraduate[0].name);
                      if (e.target.value === 'College') setSelectedProgram(EDUCATION_PROGRAMS.College[0].name);
                      if (e.target.value === 'Trades') setSelectedProgram(EDUCATION_PROGRAMS.Trades[0].name);
                    }}
                    className="w-full p-2 text-sm border rounded-lg bg-white"
                  >
                    <option value="University">University Degree</option>
                    <option value="College">College Diploma</option>
                    <option value="Trades">Skilled Trades Certification</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Program Selection</label>
                  <select value={selectedProgram} onChange={(e) => setSelectedProgram(e.target.value)} className="w-full p-2 text-sm border rounded-lg bg-white">
                    {selectedPathway === 'University' && EDUCATION_PROGRAMS.University.Undergraduate.map((p) => <option key={p.name} value={p.name}>{p.name} (${p.tuitionPerYear}/yr)</option>)}
                    {selectedPathway === 'College' && EDUCATION_PROGRAMS.College.map((p) => <option key={p.name} value={p.name}>{p.name} (${p.tuitionPerYear}/yr)</option>)}
                    {selectedPathway === 'Trades' && EDUCATION_PROGRAMS.Trades.map((p) => <option key={p.name} value={p.name}>{p.name} (${p.tuitionPerYear}/yr)</option>)}
                  </select>
                </div>
                {selectedPathway === 'University' && (
                  <div className="md:col-span-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <label className="flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                      <input type="checkbox" checked={includePostgrad} onChange={(e) => setIncludePostgrad(e.target.checked)} className="rounded text-indigo-600" />
                      Add Postgraduate / Master's Program
                    </label>
                    {includePostgrad && (
                      <select value={selectedPostgrad} onChange={(e) => setSelectedPostgrad(e.target.value)} className="w-full mt-2 p-2 text-sm border rounded-lg bg-white">
                        {EDUCATION_PROGRAMS.University.Postgraduate.map((p) => <option key={p.name} value={p.name}>{p.name} (${p.tuitionPerYear}/yr)</option>)}
                      </select>
                    )}
                  </div>
                )}
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Living Situation During Study</label>
                  <select value={livingArrangement} onChange={(e) => setLivingArrangement(e.target.value)} className="w-full p-2 text-sm border rounded-lg bg-white">
                    <option value="At Home">Living at Home with Parents ($250/mo)</option>
                    <option value="Residence">University Residence & Meal Plan ($1,250/mo)</option>
                    <option value="Off-Campus Rent">Renting Off-Campus in {cityChoice} (${(cityData.rent1Bed + cityData.utilities).toFixed(0)}/mo)</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="bg-indigo-900 text-white p-6 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-indigo-100 mb-4">Total Education Commitment</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-indigo-800 pb-2"><span className="text-indigo-300">Duration:</span><span className="font-semibold">{educationCostDetails.years} Years</span></div>
                  <div className="flex justify-between border-b border-indigo-800 pb-2"><span className="text-indigo-300">Tuition Total:</span><span>${educationCostDetails.totalTuition.toLocaleString()}</span></div>
                  <div className="flex justify-between border-b border-indigo-800 pb-2"><span className="text-indigo-300">Books & Supplies:</span><span>${educationCostDetails.totalBooks.toLocaleString()}</span></div>
                  <div className="flex justify-between border-b border-indigo-800 pb-2"><span className="text-indigo-300">Living Expenses:</span><span>${educationCostDetails.totalLiving.toLocaleString()}</span></div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-indigo-700">
                <span className="text-xs text-indigo-300 uppercase tracking-wider block">Est. Grand Total Cost</span>
                <span className="text-3xl font-extrabold text-indigo-200">${educationCostDetails.grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TRANSPORTATION */}
        {activeTab === 'transportation' && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Transportation & Commute</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                    <input type="radio" name="trans" checked={transportMethod === 'vehicle'} onChange={() => setTransportMethod('vehicle')} /> Personal Vehicle
                  </label>
                  <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                    <input type="radio" name="trans" checked={transportMethod === 'transit'} onChange={() => setTransportMethod('transit')} /> Public Transit Pass ({cityChoice})
                  </label>
                </div>
                {transportMethod === 'vehicle' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">Vehicle Model</label>
                      <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)} className="w-full p-2 text-sm border rounded-lg bg-white">
                        {Object.keys(VEHICLE_DATA).filter((k) => k !== 'Public Transit Only').map((v) => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">Annual Distance: {annualDistanceKm.toLocaleString()} km</label>
                      <input type="range" min="5000" max="35000" step="2500" value={annualDistanceKm} onChange={(e) => setAnnualDistanceKm(Number(e.target.value))} className="w-full" />
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="bg-slate-900 text-white p-6 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-100 mb-4">Monthly Transport Cost</h3>
                <p className="text-3xl font-extrabold text-emerald-400">${transportationCostMonthly.toFixed(2)} / mo</p>
                <p className="text-xs text-slate-400 mt-2">Includes finance amortization, maintenance allowance, fuel, and insurance.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: HOUSING */}
        {activeTab === 'housing' && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Housing & Living Space</h2>
              <div className="flex gap-4 mb-2">
                <button onClick={() => setHousingOwnership('rent')} className={`px-4 py-2 text-sm rounded-lg border font-semibold ${housingOwnership === 'rent' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-700'}`}>Rent in {cityChoice}</button>
                <button onClick={() => setHousingOwnership('buy')} className={`px-4 py-2 text-sm rounded-lg border font-semibold ${housingOwnership === 'buy' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-700'}`}>Buy Property</button>
              </div>
              {housingOwnership === 'rent' ? (
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Bedrooms</label>
                  <select value={bedrooms} onChange={(e) => setBedrooms(Number(e.target.value))} className="w-full p-2 text-sm border rounded-lg bg-white">
                    <option value={1}>1 Bedroom Apartment (${cityData.rent1Bed}/mo base)</option>
                    <option value={2}>2 Bedroom Apartment (${(cityData.rent1Bed * 1.3).toFixed(0)}/mo base)</option>
                    <option value={3}>3 Bedroom Townhouse (${(cityData.rent1Bed * 1.6).toFixed(0)}/mo base)</option>
                  </select>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Property Type</label>
                    <select value={housingType} onChange={(e) => setHousingType(e.target.value)} className="w-full p-2 text-sm border rounded-lg bg-white">
                      {Object.keys(HOUSING_TYPES).map((h) => <option key={h} value={h}>{h}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Home Price: ${propertyValue.toLocaleString()}</label>
                    <input type="range" min="250000" max="1200000" step="25000" value={propertyValue} onChange={(e) => setPropertyValue(Number(e.target.value))} className="w-full" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">Down Payment: {downPaymentPercent}% (${((propertyValue * downPaymentPercent) / 100).toLocaleString()})</label>
                    <input type="range" min="5" max="30" step="5" value={downPaymentPercent} onChange={(e) => setDownPaymentPercent(Number(e.target.value))} className="w-full" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">
                      Mortgage Interest Rate: {mortgageRate}% {liveData.mortgageRate ? '(Live FRED Rate Loaded)' : ''}
                    </label>
                    <input type="range" min="3.0" max="8.0" step="0.1" value={mortgageRate} onChange={(e) => setMortgageRate(Number(e.target.value))} className="w-full" />
                  </div>
                </div>
              )}
            </div>
            <div className="bg-slate-900 text-white p-6 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-100 mb-4">Total Housing Expenses</h3>
                <p className="text-3xl font-extrabold text-indigo-300">${housingCostMonthly.toFixed(2)} / mo</p>
                <p className="text-xs text-slate-400 mt-2">Includes utilities (${cityData.utilities}/mo), property tax, maintenance fees, and insurance.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: VACATION */}
        {activeTab === 'vacation' && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Vacation & Leisure Planner</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Destination Region</label>
                  <select value={vacationRegion} onChange={(e) => setVacationRegion(e.target.value)} className="w-full p-2 text-sm border rounded-lg bg-white">
                    {Object.keys(VACATION_REGIONS).map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Duration: {vacationDays} Days</label>
                  <input type="range" min="3" max="21" value={vacationDays} onChange={(e) => setVacationDays(Number(e.target.value))} className="w-full" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Travelers: {vacationTravelers}</label>
                  <input type="range" min="1" max="4" value={vacationTravelers} onChange={(e) => setVacationTravelers(Number(e.target.value))} className="w-full" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Months to Save Target: {vacationSaveMonths} Mo</label>
                  <input type="range" min="3" max="24" value={vacationSaveMonths} onChange={(e) => setVacationSaveMonths(Number(e.target.value))} className="w-full" />
                </div>
              </div>
            </div>
            <div className="bg-emerald-900 text-white p-6 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-emerald-100 mb-2">Vacation Budget</h3>
                <p className="text-2xl font-bold">${vacationCalculations.total.toLocaleString()} CAD</p>
                <p className="text-xs text-emerald-300 mt-1">
                  ≈ ${(vacationCalculations.total * liveData.cadToUsd).toLocaleString(undefined, { maximumFractionDigits: 0 })} USD (live rate)
                </p>
                <div className="mt-4 pt-4 border-t border-emerald-800 space-y-2 text-xs text-emerald-200">
                  <div className="flex justify-between"><span>Lodging & Food:</span><span>${vacationCalculations.lodgingAndFood.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span>Transport / Flights:</span><span>${vacationCalculations.transportTotal.toLocaleString()}</span></div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-emerald-700">
                <span className="text-xs text-emerald-300 block">Required Monthly Savings</span>
                <span className="text-2xl font-extrabold text-emerald-200">${vacationCalculations.monthlySave.toFixed(2)} / mo</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: INVESTMENTS */}
        {activeTab === 'investment' && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Compound Growth Simulator</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Asset Class Strategy</label>
                  <select value={investmentType} onChange={(e) => setInvestmentType(e.target.value)} className="w-full p-2 text-sm border rounded-lg bg-white">
                    {Object.keys(INVESTMENT_TYPES).map((i) => <option key={i} value={i}>{i} ({(INVESTMENT_TYPES[i].averageReturn * 100).toFixed(1)}% Return)</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Time Horizon: {investmentYears} Years</label>
                  <input type="range" min="1" max="30" value={investmentYears} onChange={(e) => setInvestmentYears(Number(e.target.value))} className="w-full" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Initial Deposit: ${initialInvestment.toLocaleString()}</label>
                  <input type="range" min="0" max="25000" step="500" value={initialInvestment} onChange={(e) => setInitialInvestment(Number(e.target.value))} className="w-full" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Monthly Contribution: ${monthlyInvestment}/mo</label>
                  <input type="range" min="25" max="2000" step="25" value={monthlyInvestment} onChange={(e) => setMonthlyInvestment(Number(e.target.value))} className="w-full" />
                </div>
              </div>
            </div>
            <div className="bg-slate-900 text-white p-6 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-100 mb-2">Projected Future Wealth</h3>
                <p className="text-3xl font-extrabold text-amber-400">${investmentProjection.finalBalance.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                <p className="text-xs text-slate-400 mt-2">Risk Level: <span className="font-semibold text-slate-200">{INVESTMENT_TYPES[investmentType].risk}</span></p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: BUDGET */}
        {activeTab === 'budget' && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Comprehensive Monthly Cash Flow</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-lg">
                <span className="text-xs font-bold text-emerald-700 uppercase">Monthly Net Income</span>
                <p className="text-2xl font-extrabold text-emerald-900">${netMonthlyIncome.toFixed(2)}</p>
                <span className="text-xs text-emerald-600">After {(cityData.taxRate * 100)}% tax in {cityChoice}</span>
              </div>
              <div className="bg-rose-50 border border-rose-200 p-4 rounded-lg">
                <span className="text-xs font-bold text-rose-700 uppercase">Total Expenses & Savings</span>
                <p className="text-2xl font-extrabold text-rose-900">${monthlyExpensesTotal.toFixed(2)}</p>
                <span className="text-xs text-rose-600">Includes all simulator allocations</span>
              </div>
              <div className={`border p-4 rounded-lg ${monthlySurplus >= 0 ? 'bg-indigo-50 border-indigo-200' : 'bg-red-50 border-red-200'}`}>
                <span className="text-xs font-bold text-indigo-700 uppercase">Monthly Net Balance</span>
                <p className={`text-2xl font-extrabold ${monthlySurplus >= 0 ? 'text-indigo-900' : 'text-red-700'}`}>${monthlySurplus.toFixed(2)}</p>
                <span className="text-xs text-indigo-600">{monthlySurplus >= 0 ? 'Surplus Cash' : 'Deficit / Overbudget'}</span>
              </div>
            </div>
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 font-semibold text-slate-700">
                  <tr>
                    <th className="p-3">Expense Category</th>
                    <th className="p-3">Source Module</th>
                    <th className="p-3 text-right">Monthly Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr><td className="p-3">Housing & Utilities</td><td className="p-3 text-slate-500">Housing Module</td><td className="p-3 text-right font-medium">${housingCostMonthly.toFixed(2)}</td></tr>
                  <tr><td className="p-3">Transportation & Fuel</td><td className="p-3 text-slate-500">Transportation Module</td><td className="p-3 text-right font-medium">${transportationCostMonthly.toFixed(2)}</td></tr>
                  <tr><td className="p-3">Vacation Savings Target</td><td className="p-3 text-slate-500">Vacation Module</td><td className="p-3 text-right font-medium">${vacationCalculations.monthlySave.toFixed(2)}</td></tr>
                  <tr><td className="p-3">Investment Contribution</td><td className="p-3 text-slate-500">Investment Module</td><td className="p-3 text-right font-medium">${monthlyInvestment.toFixed(2)}</td></tr>
                  <tr><td className="p-3">Food & Groceries (Est.)</td><td className="p-3 text-slate-500">Baseline Estimate</td><td className="p-3 text-right font-medium">$350.00</td></tr>
                  <tr><td className="p-3">Misc / Entertainment (Est.)</td><td className="p-3 text-slate-500">Baseline Estimate</td><td className="p-3 text-right font-medium">$150.00</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 8: CAREER MATRIX */}
        {activeTab === 'careers' && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-900">Career & Income Benchmark Comparison</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Comparison Career 1</label>
                <select value={compCareer1} onChange={(e) => setCompCareer1(e.target.value)} className="w-full p-2 text-sm border rounded-lg bg-white">
                  {Object.keys(CAREER_DATA).map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Comparison Career 2</label>
                <select value={compCareer2} onChange={(e) => setCompCareer2(e.target.value)} className="w-full p-2 text-sm border rounded-lg bg-white">
                  {Object.keys(CAREER_DATA).map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[careerChoice, compCareer1, compCareer2].map((cName, idx) => {
                const item = CAREER_DATA[cName];
                const net = (item.medianSalary / 12) * (1 - cityData.taxRate);
                return (
                  <div key={idx} className={`p-4 rounded-xl border ${idx === 0 ? 'bg-indigo-50 border-indigo-300 ring-2 ring-indigo-500/20' : 'bg-slate-50 border-slate-200'}`}>
                    {idx === 0 && <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block mb-1">Currently Selected</span>}
                    <h3 className="font-bold text-slate-900">{cName}</h3>
                    <p className="text-2xl font-extrabold text-slate-800 mt-2">${item.medianSalary.toLocaleString()} <span className="text-xs font-normal text-slate-500">/ yr</span></p>
                    <hr className="my-3" />
                    <div className="space-y-1 text-xs text-slate-600">
                      <p><strong>Net Monthly ({cityChoice}):</strong> ${net.toFixed(0)}/mo</p>
                      <p><strong>Education Required:</strong> {item.education}</p>
                      <p><strong>Market Outlook:</strong> {item.outlook}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 9: PRINTABLE SUMMARY */}
        {activeTab === 'summary' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 print:hidden">
              <div>
                <h2 className="font-bold text-slate-900">Student Comprehensive Summary</h2>
                <p className="text-xs text-slate-500">Print or export your tailored roadmap directly to PDF.</p>
              </div>
              <button onClick={() => window.print()} className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2 rounded-lg shadow-sm transition-colors">
                Print / Save as PDF
              </button>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-slate-900 space-y-6 print:shadow-none print:border-none print:p-0">
              <div className="border-b pb-4">
                <h1 className="text-2xl font-extrabold">Personal Student Financial Strategy</h1>
                <p className="text-sm text-slate-500">Financial Literacy Hub Report • Generated for {cityChoice}, Canada</p>
              </div>
              <div className="space-y-1">
                <h3 className="text-md font-bold text-indigo-900 uppercase tracking-wide">1. Financial Personality Profile</h3>
                <p className="text-sm"><strong>Archetype:</strong> {personalityResult.name}</p>
                <p className="text-sm text-slate-600">{personalityResult.description}</p>
              </div>
              <div className="space-y-1 border-t pt-4">
                <h3 className="text-md font-bold text-indigo-900 uppercase tracking-wide">2. Education & Pathway Choice</h3>
                <p className="text-sm"><strong>Track:</strong> {selectedPathway} — {selectedProgram} {includePostgrad ? `+ ${selectedPostgrad}` : ''}</p>
                <p className="text-sm"><strong>Est. Total Commitment ({educationCostDetails.years} yrs):</strong> ${educationCostDetails.grandTotal.toLocaleString()}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t pt-4">
                <div>
                  <h3 className="text-md font-bold text-indigo-900 uppercase tracking-wide">3. Transportation</h3>
                  <p className="text-sm"><strong>Option:</strong> {transportMethod === 'vehicle' ? vehicleType : `Public Transit Pass (${cityChoice})`}</p>
                  <p className="text-sm"><strong>Monthly Cost:</strong> ${transportationCostMonthly.toFixed(2)}/mo</p>
                </div>
                <div>
                  <h3 className="text-md font-bold text-indigo-900 uppercase tracking-wide">4. Housing</h3>
                  <p className="text-sm"><strong>Option:</strong> {housingOwnership === 'rent' ? `${bedrooms} Bed Rent in ${cityChoice}` : `Buying ${housingType}`}</p>
                  <p className="text-sm"><strong>Monthly Expense:</strong> ${housingCostMonthly.toFixed(2)}/mo</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t pt-4">
                <div>
                  <h3 className="text-md font-bold text-indigo-900 uppercase tracking-wide">5. Vacation Plan</h3>
                  <p className="text-sm"><strong>Target:</strong> {vacationRegion} ({vacationDays} Days)</p>
                  <p className="text-sm"><strong>Savings Allocation:</strong> ${vacationCalculations.monthlySave.toFixed(2)}/mo</p>
                </div>
                <div>
                  <h3 className="text-md font-bold text-indigo-900 uppercase tracking-wide">6. Investments</h3>
                  <p className="text-sm"><strong>Strategy:</strong> {investmentType}</p>
                  <p className="text-sm"><strong>{investmentYears}-Yr Wealth Projection:</strong> ${investmentProjection.finalBalance.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                </div>
              </div>
              <div className="border-t pt-4 space-y-2">
                <h3 className="text-md font-bold text-indigo-900 uppercase tracking-wide">7. Cash Flow Overview ({careerChoice})</h3>
                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-lg border text-sm text-center">
                  <div><strong>Net Income:</strong> ${netMonthlyIncome.toFixed(0)}/mo</div>
                  <div><strong>Total Expenses:</strong> ${monthlyExpensesTotal.toFixed(0)}/mo</div>
                  <div className={monthlySurplus >= 0 ? 'text-emerald-700 font-bold' : 'text-red-700 font-bold'}>
                    <strong>Net Balance:</strong> ${monthlySurplus.toFixed(0)}/mo
                  </div>
                </div>
              </div>
              <div className="border-t pt-4 text-xs text-slate-500">
                <p><strong>Actionable Advice:</strong> Keep emergency cash reserves equivalent to 3 to 6 months of total expenses (${(monthlyExpensesTotal * 4).toFixed(0)}). Prioritize paying off any high-interest debt prior to aggressive growth investing.</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
