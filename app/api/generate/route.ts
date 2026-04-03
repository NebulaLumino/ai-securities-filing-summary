import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY || '',
  baseURL: process.env.DEEPSEEK_BASE_URL || undefined,
});

export async function POST(req: NextRequest) {
  try {
    const { companyName, filingType, fiscalYear, investorAudience, keyMetricsFocus } = await req.json();

    const prompt = `You are an expert financial analyst specializing in SEC filings and investor communications. Generate a professional investor-facing summary of a ${filingType} SEC filing.

## INPUT
- **Company:** ${companyName || 'Not specified — use illustrative company context or generate representative analysis'}
- **Filing Type:** ${filingType}
- **Fiscal Year:** ${fiscalYear}
- **Target Audience:** ${investorAudience}
- **Key Metrics Focus:** ${keyMetricsFocus || 'General overview of all material financial metrics'}

## OUTPUT FORMAT
Produce a comprehensive SEC filing summary in markdown with all sections:

### 📋 FILING OVERVIEW
- Filing type and SEC form number
- Filing date and period covered
- Company industry and key business description
- Auditor information

### 📊 EXECUTIVE SUMMARY (2-3 paragraphs)
High-level overview of the filing tailored for ${investorAudience}, highlighting the most material developments, financial performance, and strategic initiatives. Written in clear, professional investor relations language.

### 💰 FINANCIAL HIGHLIGHTS
Organized table with key financial metrics:
| Metric | FY ${fiscalYear} | FY ${parseInt(fiscalYear) - 1} | YoY Change |
|--------|------------------|-------------------------------|-----------|
| Revenue | | | |
| Net Income | | | |
| EBITDA | | | |
| EPS | | | |
| Total Assets | | | |
| Cash & Equivalents | | | |
| Long-Term Debt | | | |

Note: Fill in representative figures for illustrative companies or note where actual figures would appear.

### ⚠️ RISK FACTORS (Item 1A Summary)
Summary of the most significant risk factors disclosed, categorized by:
- Industry-specific risks
- Regulatory/legal risks
- Operational risks
- Financial/market risks
- Macroeconomic risks

### 📈 MD&A SUMMARY (Management's Discussion & Analysis)
Key themes from management's discussion:
- Business environment and outlook
- Results of operations (revenue, costs, margins)
- Liquidity and capital resources
- Critical accounting estimates
- Off-balance sheet arrangements

### 📌 INVESTOR TAKEAWAYS
Bullet-point summary of the 5-7 most important takeaways for ${investorAudience}:
- Positive developments and catalysts
- Areas of concern or watch items
- Forward-looking guidance highlights
- Key ratios and valuation implications

### 🔗 RELATED FILINGS & DEADLINES
Note related SEC filings and upcoming disclosure obligations.

---

IMPORTANT: Write in professional investor relations tone. Use plain English accessible to ${investorAudience}. Do not fabricate specific financial figures for real companies — provide the analytical framework and representative/example data with clear notation.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4,
      max_tokens: 3500,
    });

    const output = completion.choices[0]?.message?.content || 'No output generated.';
    return NextResponse.json({ output });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Generation failed' }, { status: 500 });
  }
}
