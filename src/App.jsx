import React, { useState, useEffect } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState(1);
  const [liveData, setLiveData] = useState({ status: 'loading', rate: null, note: '' });

  // Student simulation state
  const [profile, setProfile] = useState({
    name: '',
    personality: 'Balanced Builder',
    education: 'Bachelor Degree',
    tuition: 32000,
    career: 'Software Developer',
    salary: 68000,
    housing: '1-Bedroom Apartment',
    rent: 1450,
    transport: 'Used Sedan',
    transportCost: 380,
    vacation: 'Weekend Road Trip',
    vacationCost: 850,
    monthlyInvestment: 400,
    expectedReturn: 7,
  });

  useEffect(() => {
    fetch('/api/live-data')
      .then((res) => (res.ok ? res.json() : Promise.reject('Unavailable')))
      .then((data) => {
        setLiveData({
          status: 'connected',
          rate: data.cadToUsd || data.rate || '0.72',
          note: data.source || 'Live API',
        });
      })
      .catch(() => {
        setLiveData({
          status: 'fallback',
          rate: '0.72',
          note: 'Using demo rate (offline fallback)',
        });
      });
  }, []);

  const update = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  // Monthly budget math
  const monthlyGross = profile.salary / 12;
  const estTax = monthlyGross * 0.22;
  const monthlyNet = monthlyGross - estTax;
  const monthlyVacation = profile.vacationCost / 12;
  const totalExpenses =
    Number(profile.rent) +
    Number(profile.transportCost) +
    monthlyVacation +
    Number(profile.monthlyInvestment);
  const monthlySurplus = monthlyNet - totalExpenses;

  // 10-year investment projection
  const r = profile.expectedReturn / 100 / 12;
  const n = 120;
  const futureValue =
    r > 0
      ? profile.monthlyInvestment * ((Math.pow(1 + r, n) - 1) / r)
      : profile.monthlyInvestment * n;

  const tabs = [
    { id: 1, label: '1. Personality' },
    { id: 2, label: '2. Education' },
    { id: 3, label: '3. Career' },
    { id: 4, label: '4. Housing' },
    { id: 5, label: '5. Transport' },
    { id: 6, label: '6. Vacation' },
    { id: 7, label: '7. Investing' },
    { id: 8, label: '8. Budget' },
    { id: 9, label: '9. Printable Summary' },
  ];

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-indigo-700 text-white shadow-md print:hidden">
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Financial Literacy Hub</h1>
            <p className="text-indigo-200 text-sm">Interactive Student Budget & Life Simulator</p>
          </div>
          <div className="bg-indigo-800/80 border border-indigo-500/40 rounded-lg px-3 py-1.5 text-xs flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                liveData.status === 'connected' ? 'bg-emerald-400' : 'bg-amber-300'
              }`}
            />
            <span>
              {liveData.status === 'connected'
                ? `Live Data Connected • CAD→USD: ${liveData.rate}`
                : liveData.status === 'loading'
                ? 'Connecting to live data...'
                : `Demo Mode • CAD→USD: ${liveData.rate}`}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="bg-indigo-800/60 overflow-x-auto">
          <div className="max-w-5xl mx-auto px-2 flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition ${
                  activeTab === tab.id
                    ? 'border-white text-white bg-indigo-900/40'
                    : 'border-transparent text-indigo-200 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          {activeTab === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">1. Student Profile & Money Personality</h2>
              <p className="text-slate-600 text-sm">Start by entering your name and choosing the money mindset that fits you best.</p>
              <div>
                <label className="block text-sm font-medium mb-1">Student Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Enter your name"
                  className="w-full max-w-md border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>
              <div className="grid sm:grid-cols-3 gap-3 pt-2">
                {['Cautious Saver', 'Balanced Builder', 'Bold Investor'].map((type) => (
                  <button
                    key={type}
                    onClick={() => update('personality', type)}
                    className={`p-4 rounded-lg border text-left transition ${
                      profile.personality === type
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                        : 'border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="font-semibold">{type}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">2. Education Path</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { label: 'Trade / Skilled Certification', cost: 12000 },
                  { label: 'College Diploma (2 Years)', cost: 16000 },
                  { label: 'Bachelor Degree (4 Years)', cost: 32000 },
                  { label: 'Graduate / Professional Degree', cost: 58000 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => {
                      update('education', opt.label);
                      update('tuition', opt.cost);
                    }}
                    className={`p-4 rounded-lg border text-left ${
                      profile.education === opt.label
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="font-semibold">{opt.label}</div>
                    <div className="text-sm text-slate-500">Est. Total Tuition: ${opt.cost.toLocaleString()}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">3. Career & Starting Salary</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { label: 'Retail / Hospitality Supervisor', salary: 42000 },
                  { label: 'Electrician / Skilled Trade', salary: 62000 },
                  { label: 'Software Developer', salary: 68000 },
                  { label: 'Registered Nurse', salary: 74000 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => {
                      update('career', opt.label);
                      update('salary', opt.salary);
                    }}
                    className={`p-4 rounded-lg border text-left ${
                      profile.career === opt.label
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="font-semibold">{opt.label}</div>
                    <div className="text-sm text-slate-500">${opt.salary.toLocaleString()} / year gross</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 4 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">4. Housing</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { label: 'Roommate Shared Apartment', cost: 850 },
                  { label: 'Studio Apartment', cost: 1150 },
                  { label: '1-Bedroom Apartment', cost: 1450 },
                  { label: '2-Bedroom Townhouse', cost: 1950 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => {
                      update('housing', opt.label);
                      update('rent', opt.cost);
                    }}
                    className={`p-4 rounded-lg border text-left ${
                      profile.housing === opt.label
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="font-semibold">{opt.label}</div>
                    <div className="text-sm text-slate-500">${opt.cost.toLocaleString()} / month</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 5 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">5. Transportation</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { label: 'Public Transit Pass', cost: 90 },
                  { label: 'Used Sedan', cost: 380 },
                  { label: 'New Compact SUV', cost: 690 },
                  { label: 'Electric Vehicle', cost: 580 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => {
                      update('transport', opt.label);
                      update('transportCost', opt.cost);
                    }}
                    className={`p-4 rounded-lg border text-left ${
                      profile.transport === opt.label
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="font-semibold">{opt.label}</div>
                    <div className="text-sm text-slate-500">${opt.cost.toLocaleString()} / month (incl. fuel/ins.)</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 6 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">6. Annual Vacation</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { label: 'Staycation', cost: 300 },
                  { label: 'Weekend Road Trip', cost: 850 },
                  { label: 'All-Inclusive Resort', cost: 2400 },
                  { label: 'International Backpacking', cost: 3800 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => {
                      update('vacation', opt.label);
                      update('vacationCost', opt.cost);
                    }}
                    className={`p-4 rounded-lg border text-left ${
                      profile.vacation === opt.label
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="font-semibold">{opt.label}</div>
                    <div className="text-sm text-slate-500">${opt.cost.toLocaleString()} / year (${(opt.cost / 12).toFixed(0)}/mo)</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 7 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">7. Monthly Investing</h2>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Monthly Contribution: <strong>${profile.monthlyInvestment}</strong>
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="1500"
                    step="50"
                    value={profile.monthlyInvestment}
                    onChange={(e) => update('monthlyInvestment', Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Expected Annual Return: <strong>{profile.expectedReturn}%</strong>
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="10"
                    step="1"
                    value={profile.expectedReturn}
                    onChange={(e) => update('expectedReturn', Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <div className="text-sm text-emerald-700">Projected Value in 10 Years</div>
                  <div className="text-2xl font-bold text-emerald-900">
                    ${futureValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 8 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">8. Monthly Budget Snapshot</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-slate-50 border">
                  <div className="text-xs uppercase text-slate-500 font-semibold">Est. Net Income</div>
                  <div className="text-2xl font-bold">${monthlyNet.toFixed(0)}/mo</div>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border">
                  <div className="text-xs uppercase text-slate-500 font-semibold">Total Expenses + Investing</div>
                  <div className="text-2xl font-bold">${totalExpenses.toFixed(0)}/mo</div>
                </div>
                <div
                  className={`p-4 rounded-lg border ${
                    monthlySurplus >= 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'
                  }`}
                >
                  <div className="text-xs uppercase text-slate-500 font-semibold">Remaining Balance</div>
                  <div className="text-2xl font-bold">${monthlySurplus.toFixed(0)}/mo</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 9 && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Financial Literacy Hub — Summary Report</h2>
                  <p className="text-sm text-slate-500">
                    Student: <strong>{profile.name || 'Unnamed Student'}</strong> • Personality: {profile.personality}
                  </p>
                </div>
                <button
                  onClick={handlePrint}
                  className="print:hidden bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg shadow-sm"
                >
                  Print / Save as PDF
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3 bg-slate-50 rounded border"><strong>Education:</strong> {profile.education} (${profile.tuition.toLocaleString()})</div>
                <div className="p-3 bg-slate-50 rounded border"><strong>Career:</strong> {profile.career} (${profile.salary.toLocaleString()}/yr)</div>
                <div className="p-3 bg-slate-50 rounded border"><strong>Housing:</strong> {profile.housing} (${profile.rent}/mo)</div>
                <div className="p-3 bg-slate-50 rounded border"><strong>Transport:</strong> {profile.transport} (${profile.transportCost}/mo)</div>
                <div className="p-3 bg-slate-50 rounded border"><strong>Vacation:</strong> {profile.vacation} (${profile.vacationCost}/yr)</div>
                <div className="p-3 bg-slate-50 rounded border"><strong>Investing:</strong> ${profile.monthlyInvestment}/mo @ {profile.expectedReturn}%</div>
              </div>

              <div className="p-4 rounded-lg bg-indigo-50 border border-indigo-200 flex flex-wrap justify-between gap-4">
                <div>
                  <div className="text-xs text-indigo-700 uppercase font-semibold">Monthly Surplus / Deficit</div>
                  <div className="text-xl font-bold text-indigo-950">${monthlySurplus.toFixed(0)} / mo</div>
                </div>
                <div>
                  <div className="text-xs text-indigo-700 uppercase font-semibold">10-Year Investment Projection</div>
                  <div className="text-xl font-bold text-indigo-950">
                    ${futureValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Next/Prev Buttons */}
          <div className="mt-8 pt-4 border-t flex justify-between print:hidden">
            <button
              onClick={() => setActiveTab((t) => Math.max(1, t - 1))}
              disabled={activeTab === 1}
              className="px-4 py-2 rounded-lg border border-slate-300 text-sm disabled:opacity-40 hover:bg-slate-50"
            >
              ← Previous
            </button>
            <button
              onClick={() => setActiveTab((t) => Math.min(9, t + 1))}
              disabled={activeTab === 9}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm disabled:opacity-40 hover:bg-indigo-700"
            >
              Next →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
