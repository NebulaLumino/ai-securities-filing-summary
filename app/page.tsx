'use client';
import { useState } from 'react';

export default function Home() {
  const [companyName, setCompanyName] = useState('');
  const [filingType, setFilingType] = useState('10-K');
  const [fiscalYear, setFiscalYear] = useState('2024');
  const [investorAudience, setInvestorAudience] = useState('institutional');
  const [keyMetricsFocus, setKeyMetricsFocus] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyName, filingType, fiscalYear, investorAudience, keyMetricsFocus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-blue-400">📈</span> AI Securities Filing Summary
          </h1>
          <p className="text-gray-400">Generate investor-facing summaries of SEC filings (10-K, S-1, 8-K)</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Company Name</label>
            <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g., Apple Inc., Tesla, Inc."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Filing Type</label>
              <select value={filingType} onChange={(e) => setFilingType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="10-K">10-K (Annual Report)</option>
                <option value="10-Q">10-Q (Quarterly Report)</option>
                <option value="S-1">S-1 (IPO Registration)</option>
                <option value="8-K">8-K (Material Event)</option>
                <option value="DEF-14A">DEF-14A (Proxy Statement)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Fiscal Year</label>
              <input type="text" value={fiscalYear} onChange={(e) => setFiscalYear(e.target.value)}
                placeholder="e.g., 2024"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Investor Audience</label>
            <select value={investorAudience} onChange={(e) => setInvestorAudience(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="institutional">Institutional Investors</option>
              <option value="retail">Retail Investors</option>
              <option value="analyst">Equity Research Analysts</option>
              <option value="regulatory">Regulatory / Compliance Review</option>
              <option value="media">Financial Media</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Key Metrics to Focus On</label>
            <input type="text" value={keyMetricsFocus} onChange={(e) => setKeyMetricsFocus(e.target.value)}
              placeholder="e.g., Revenue growth, EBITDA, cash position, debt ratios"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            {loading ? 'Generating Summary...' : 'Generate Securities Filing Summary'}
          </button>
        </form>

        {error && <div className="mt-6 bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300">{error}</div>}

        {output && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-blue-400">SEC Filing Summary</h2>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-sm text-gray-400 hover:text-white bg-gray-800 px-3 py-1 rounded">Copy</button>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 overflow-x-auto">
              <pre className="whitespace-pre-wrap text-sm font-mono text-gray-200">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
