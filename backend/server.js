const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data for AI costs
const mockData = {
  summary: {
    totalCost: 125000,
    monthlyGrowth: 12.5,
    apiCalls: 2450000,
    gpuHours: 1250,
    storage: 500,
    inference: 85000
  },
  costByProvider: [
    { name: 'AWS', value: 52000, percentage: 41.6 },
    { name: 'Azure', value: 38000, percentage: 30.4 },
    { name: 'GCP', value: 35000, percentage: 28.0 }
  ],
  costByService: [
    { category: 'API Calls', aws: 25000, azure: 18000, gcp: 15000 },
    { category: 'GPU Training', aws: 15000, azure: 12000, gcp: 10000 },
    { category: 'Model Inference', aws: 8000, azure: 6000, gcp: 7000 },
    { category: 'Storage', aws: 4000, azure: 2000, gcp: 3000 }
  ],
  monthlyTrend: [
    { month: 'Jan', total: 98000, aws: 40000, azure: 30000, gcp: 28000 },
    { month: 'Feb', total: 105000, aws: 43000, azure: 32000, gcp: 30000 },
    { month: 'Mar', total: 112000, aws: 46000, azure: 34000, gcp: 32000 },
    { month: 'Apr', total: 118000, aws: 48000, azure: 36000, gcp: 34000 },
    { month: 'May', total: 125000, aws: 52000, azure: 38000, gcp: 35000 }
  ],
  insights: [
    {
      id: 1,
      type: 'cost-saving',
      title: 'Switch to GPT-3.5 for Basic Tasks',
      description: 'Replace GPT-4 with GPT-3.5 for simple text classification tasks',
      potentialSaving: 15000,
      savingPercentage: 12,
      priority: 'high',
      implementation: 'Easy'
    },
    {
      id: 2,
      type: 'optimization',
      title: 'Optimize GPU Instance Types',
      description: 'Use spot instances for non-critical training workloads',
      potentialSaving: 8500,
      savingPercentage: 7,
      priority: 'medium',
      implementation: 'Medium'
    },
    {
      id: 3,
      type: 'efficiency',
      title: 'Implement Caching Strategy',
      description: 'Cache frequent API responses to reduce redundant calls',
      potentialSaving: 5200,
      savingPercentage: 4,
      priority: 'medium',
      implementation: 'Hard'
    },
    {
      id: 4,
      type: 'scaling',
      title: 'Batch Processing for Inference',
      description: 'Combine multiple requests to improve throughput efficiency',
      potentialSaving: 3800,
      savingPercentage: 3,
      priority: 'low',
      implementation: 'Medium'
    }
  ],
  forecasting: {
    predictions: [
      { month: 'Jun', predicted: 132000, actual: null, confidence: 85 },
      { month: 'Jul', predicted: 138000, actual: null, confidence: 82 },
      { month: 'Aug', predicted: 145000, actual: null, confidence: 78 },
      { month: 'Sep', predicted: 152000, actual: null, confidence: 75 },
      { month: 'Oct', predicted: 159000, actual: null, confidence: 72 },
      { month: 'Nov', predicted: 165000, actual: null, confidence: 70 }
    ],
    anomalies: [
      {
        id: 1,
        date: '2024-05-15',
        service: 'API Calls',
        provider: 'AWS',
        expected: 45000,
        actual: 67500,
        deviation: 50,
        severity: 'high',
        description: 'Unusual spike in GPT-4 API calls during model training',
        impact: 22500
      },
      {
        id: 2,
        date: '2024-05-22',
        service: 'GPU Training',
        provider: 'Azure',
        expected: 12000,
        actual: 8500,
        deviation: -29,
        severity: 'medium',
        description: 'Lower than expected GPU usage due to optimized training pipeline',
        impact: -3500
      },
      {
        id: 3,
        date: '2024-05-28',
        service: 'Storage',
        provider: 'GCP',
        expected: 3000,
        actual: 4200,
        deviation: 40,
        severity: 'low',
        description: 'Increased data storage for new model artifacts',
        impact: 1200
      }
    ],
    seasonality: {
      pattern: 'weekly',
      description: 'AI costs typically increase 15-20% during weekdays due to business hours usage',
      factors: [
        { factor: 'Business Hours', impact: 18 },
        { factor: 'Model Training Cycles', impact: 25 },
        { factor: 'API Request Volume', impact: 12 },
        { factor: 'Batch Processing', impact: -8 }
      ]
    },
    recommendations: [
      {
        type: 'scaling',
        title: 'Prepare for 25% Growth',
        description: 'Based on current trends, expect significant cost increase over next 6 months',
        action: 'Consider budget reallocation and cost optimization initiatives'
      },
      {
        type: 'timing',
        title: 'Schedule Training During Off-Peak',
        description: 'Move non-critical training to weekends to reduce costs by 15%',
        action: 'Implement automated scheduling for batch jobs'
      }
    ]
  }
};

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI FinOps API is running' });
});

app.get('/api/summary', (req, res) => {
  res.json(mockData.summary);
});

app.get('/api/cost-by-provider', (req, res) => {
  res.json(mockData.costByProvider);
});

app.get('/api/cost-by-service', (req, res) => {
  res.json(mockData.costByService);
});

app.get('/api/monthly-trend', (req, res) => {
  res.json(mockData.monthlyTrend);
});

app.get('/api/insights', (req, res) => {
  res.json(mockData.insights);
});

// Forecasting endpoints
app.get('/api/forecasting/predictions', (req, res) => {
  const { timeframe = '6m' } = req.query;
  res.json(mockData.forecasting.predictions);
});

app.get('/api/forecasting/anomalies', (req, res) => {
  const { severity } = req.query;
  let anomalies = mockData.forecasting.anomalies;
  
  if (severity) {
    anomalies = anomalies.filter(a => a.severity === severity);
  }
  
  res.json(anomalies);
});

app.get('/api/forecasting/seasonality', (req, res) => {
  res.json(mockData.forecasting.seasonality);
});

app.get('/api/forecasting/recommendations', (req, res) => {
  res.json(mockData.forecasting.recommendations);
});

// Natural Language Copilot endpoint
app.post('/api/copilot/query', (req, res) => {
  const { query, context } = req.body;
  
  if (!query) {
    return res.status(400).json({
      success: false,
      message: 'Query is required'
    });
  }

  // Mock AI responses based on query keywords
  const responses = {
    cost: "Based on your current spending of $125K/month, your AI costs have grown 12.5% compared to last month. The main drivers are increased API calls (2.45M) and GPU training hours (1,250). AWS accounts for 41.6% of your spend.",
    
    savings: "I've identified $32,500 in potential monthly savings across 4 recommendations. The highest impact is switching to GPT-3.5 for basic tasks, which could save $15K (12%). Would you like me to analyze the implementation steps?",
    
    forecast: "Your AI costs are projected to reach $165K by November, representing a 25% increase over 6 months. This growth is driven by increased model training and API usage. I recommend preparing budget adjustments and implementing cost optimization strategies.",
    
    anomaly: "I detected 3 recent anomalies: a 50% spike in AWS API calls on May 15th ($22.5K impact), unexpectedly low Azure GPU usage on May 22nd (-$3.5K), and increased GCP storage costs on May 28th ($1.2K impact). The API spike appears related to model training activities.",
    
    aws: "AWS represents your largest spend at $52K (41.6% of total). Main services: API Calls ($25K), GPU Training ($15K), Model Inference ($8K), Storage ($4K). Recent anomaly detected with 50% spike in API usage.",
    
    azure: "Azure costs are $38K monthly (30.4% of total). Services breakdown: API Calls ($18K), GPU Training ($12K), Model Inference ($6K), Storage ($2K). Recent efficiency improvement reduced GPU usage by 29%.",
    
    gcp: "Google Cloud spend is $35K monthly (28.0% of total). Distribution: API Calls ($15K), GPU Training ($10K), Model Inference ($7K), Storage ($3K). Storage costs increased 40% recently due to new model artifacts.",
    
    optimize: "Top optimization opportunities: 1) Switch to GPT-3.5 for basic tasks (-$15K), 2) Use spot instances for training (-$8.5K), 3) Implement API caching (-$5.2K), 4) Batch inference requests (-$3.8K). Total potential savings: $32.5K/month.",
    
    default: "I can help you analyze AI costs, identify savings opportunities, forecast future spending, and detect anomalies. Try asking about costs, savings, forecasts, specific providers (AWS/Azure/GCP), or optimization strategies."
  };

  // Simple keyword matching for demo
  const queryLower = query.toLowerCase();
  let response = responses.default;
  
  for (const [keyword, answer] of Object.entries(responses)) {
    if (keyword !== 'default' && queryLower.includes(keyword)) {
      response = answer;
      break;
    }
  }

  // Simulate AI processing delay
  setTimeout(() => {
    res.json({
      success: true,
      response: response,
      query: query,
      timestamp: new Date().toISOString(),
      suggestions: [
        "Show me cost breakdown by provider",
        "What are the biggest cost drivers?",
        "Forecast next quarter spending",
        "Identify recent anomalies"
      ]
    });
  }, 800 + Math.random() * 1200); // Random delay 0.8-2s for realism
});

// Authentication endpoint (mock)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Mock authentication - accept any email/password
  if (email && password) {
    res.json({
      success: true,
      user: {
        id: 1,
        email: email,
        name: 'Demo User',
        role: 'Project Lead'
      },
      token: 'mock-jwt-token'
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Email and password required'
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 AI FinOps API server running on port ${PORT}`);
}); 