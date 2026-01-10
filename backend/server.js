const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// --- THE COMPARISON DATABASE ---
const comparisons = {
    tech: {
        title: "Startup vs. MNC",
        optionA: {
            role: "Startup Developer",
            pros: "Fast growth, Huge learning curve, Stock options",
            cons: "Low stability, Long hours, Lower starting cash",
            stats: { salary: "₹6L - ₹15L", risk: "High", freedom: "High" }
        },
        optionB: {
            role: "MNC Engineer",
            pros: "High stability, Brand name, Clear structure",
            cons: "Slower growth, Boring work, Office politics",
            stats: { salary: "₹4L - ₹8L", risk: "Low", freedom: "Low" }
        },
        referee_verdict: "If you are young and hungry, choose the Startup. If you have loans or need safety, choose the MNC."
    },
    finance: {
        title: "Investment Banking vs. Corporate Finance",
        optionA: {
            role: "Investment Banker",
            pros: "Massive bonuses, High status, Elite network",
            cons: "Zero work-life balance (80hr weeks), High stress",
            stats: { salary: "₹15L - ₹40L", risk: "Medium", freedom: "None" }
        },
        optionB: {
            role: "Corporate Finance",
            pros: "Great work-life balance, Good salary, Stable",
            cons: "Slower promotions, Less excitement",
            stats: { salary: "₹8L - ₹15L", risk: "Low", freedom: "Good" }
        },
        referee_verdict: "Choose Banking if you want to get rich fast and don't mind suffering. Choose Corp Finance if you want a happy life."
    },
    default: {
        title: "Masters (MBA/MS) vs. Job",
        optionA: {
            role: "Higher Studies (MBA/MS)",
            pros: "Long-term career jump, Networking, Specialization",
            cons: "High cost, 2 years no income, Student debt",
            stats: { salary: "Investment", risk: "Medium", freedom: "High" }
        },
        optionB: {
            role: "Direct Job",
            pros: "Immediate money, Real experience, Independence",
            cons: "Slower salary hikes, Harder to pivot later",
            stats: { salary: "Income", risk: "Low", freedom: "Medium" }
        },
        referee_verdict: "Take the Job if you need money now. Take the Masters if you can afford to invest in your future."
    }
};

app.post('/api/analyze-career', (req, res) => {
    const interestLower = req.body.interests ? req.body.interests.toLowerCase() : "";
    
    let result = comparisons.default;

    if (interestLower.includes('code') || interestLower.includes('tech') || interestLower.includes('dev')) {
        result = comparisons.tech;
    } else if (interestLower.includes('finance') || interestLower.includes('stock') || interestLower.includes('money')) {
        result = comparisons.finance;
    }

    setTimeout(() => res.json(result), 1500);
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));