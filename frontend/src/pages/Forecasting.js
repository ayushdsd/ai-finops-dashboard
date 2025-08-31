import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  Calendar, 
  Target,
  Activity,
  Brain,
  Zap,
  BarChart3
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ScatterChart,
  Scatter
} from 'recharts';

const Forecasting = () => {
  const [predictions, setPredictions] = useState([]);
  const [anomalies, setAnomalies] = useState([]);
  const [seasonality, setSeasonality] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('6m');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [predictionsRes, anomaliesRes, seasonalityRes, recommendationsRes] = await Promise.all([
          fetch('/api/forecasting/predictions'),
          fetch('/api/forecasting/anomalies'),
          fetch('/api/forecasting/seasonality'),
          fetch('/api/forecasting/recommendations')
        ]);

        const predictionsData = await predictionsRes.json();
        const anomaliesData = await anomaliesRes.json();
        const seasonalityData = await seasonalityRes.json();
        const recommendationsData = await recommendationsRes.json();

        setPredictions(predictionsData);
        setAnomalies(anomaliesData);
        setSeasonality(seasonalityData);
        setRecommendations(recommendationsData);
      } catch (error) {
        console.error('Error fetching forecasting data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'low':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'medium':
        return <Activity className="h-4 w-4 text-yellow-600" />;
      case 'low':
        return <Target className="h-4 w-4 text-blue-600" />;
      default:
        return <BarChart3 className="h-4 w-4 text-gray-600" />;
    }
  };

  // Combine historical and predicted data for chart
  const historicalData = [
    { month: 'Jan', predicted: 98000, actual: 98000, confidence: 100 },
    { month: 'Feb', predicted: 105000, actual: 105000, confidence: 100 },
    { month: 'Mar', predicted: 112000, actual: 112000, confidence: 100 },
    { month: 'Apr', predicted: 118000, actual: 118000, confidence: 100 },
    { month: 'May', predicted: 125000, actual: 125000, confidence: 100 }
  ];

  const combinedData = [...historicalData, ...predictions];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">AI Cost Forecasting</h1>
        <p className="text-gray-600">Predict future costs, detect anomalies, and understand usage patterns</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">6-Month Projection</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatCurrency(predictions[predictions.length - 1]?.predicted || 0)}
              </p>
            </div>
            <div className="bg-blue-50 p-3 rounded-full">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">+32% projected growth</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Anomalies</p>
              <p className="text-2xl font-bold text-red-600">{anomalies.length}</p>
            </div>
            <div className="bg-red-50 p-3 rounded-full">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            {anomalies.filter(a => a.severity === 'high').length} high priority
          </p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Prediction Confidence</p>
              <p className="text-2xl font-bold text-green-600">
                {predictions[0]?.confidence || 0}%
              </p>
            </div>
            <div className="bg-green-50 p-3 rounded-full">
              <Brain className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">Next month accuracy</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Seasonal Pattern</p>
              <p className="text-2xl font-bold text-purple-600">Weekly</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-full">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">+18% on weekdays</p>
        </div>
      </div>

      {/* Forecast Chart */}
      <div className="card mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Cost Forecast & Confidence Intervals</h3>
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-primary-500"
          >
            <option value="3m">3 Months</option>
            <option value="6m">6 Months</option>
            <option value="12m">12 Months</option>
          </select>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={combinedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `$${value/1000}k`} />
              <Tooltip 
                formatter={(value, name) => [
                  formatCurrency(value), 
                  name === 'predicted' ? 'Predicted' : 'Actual'
                ]}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="actual"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.3}
                name="Historical"
              />
              <Area
                type="monotone"
                dataKey="predicted"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.2}
                strokeDasharray="5 5"
                name="Forecast"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Anomalies & Seasonality */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Anomaly Detection */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Anomalies</h3>
          <div className="space-y-4">
            {anomalies.map((anomaly) => (
              <div key={anomaly.id} className={`border rounded-lg p-4 ${getSeverityColor(anomaly.severity)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      {getSeverityIcon(anomaly.severity)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium">{anomaly.service}</span>
                        <span className="text-xs bg-white px-2 py-1 rounded">{anomaly.provider}</span>
                      </div>
                      <p className="text-sm mb-2">{anomaly.description}</p>
                      <div className="flex items-center space-x-4 text-xs">
                        <span>Expected: {formatCurrency(anomaly.expected)}</span>
                        <span>Actual: {formatCurrency(anomaly.actual)}</span>
                        <span className={anomaly.deviation > 0 ? 'text-red-600' : 'text-green-600'}>
                          {anomaly.deviation > 0 ? '+' : ''}{anomaly.deviation}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      {anomaly.impact > 0 ? '+' : ''}{formatCurrency(anomaly.impact)}
                    </p>
                    <p className="text-xs text-gray-500">{anomaly.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Seasonality Analysis */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Seasonality Patterns</h3>
          {seasonality && (
            <div>
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">{seasonality.description}</p>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-blue-800">
                    Primary Pattern: {seasonality.pattern}
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900">Impact Factors</h4>
                {seasonality.factors.map((factor, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{factor.factor}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${factor.impact > 0 ? 'bg-red-500' : 'bg-green-500'}`}
                          style={{ width: `${Math.abs(factor.impact) * 4}px` }}
                        ></div>
                      </div>
                      <span className={`text-sm font-medium ${factor.impact > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {factor.impact > 0 ? '+' : ''}{factor.impact}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Forecast Recommendations */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Forecasting Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <Zap className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 mb-2">{rec.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm font-medium text-blue-800">Action Required:</p>
                    <p className="text-sm text-blue-700">{rec.action}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Forecasting; 