import React, { useState, useEffect } from 'react';
import { 
  Lightbulb, 
  TrendingDown, 
  TrendingUp, 
  Zap, 
  Target,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';

const Insights = () => {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const response = await fetch('/api/insights');
        const data = await response.json();
        setInsights(data);
      } catch (error) {
        console.error('Error fetching insights:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'cost-saving':
        return <TrendingDown className="h-5 w-5 text-green-600" />;
      case 'optimization':
        return <Zap className="h-5 w-5 text-blue-600" />;
      case 'efficiency':
        return <Target className="h-5 w-5 text-purple-600" />;
      case 'scaling':
        return <TrendingUp className="h-5 w-5 text-orange-600" />;
      default:
        return <Lightbulb className="h-5 w-5 text-yellow-600" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'cost-saving':
        return 'bg-green-50 border-green-200';
      case 'optimization':
        return 'bg-blue-50 border-blue-200';
      case 'efficiency':
        return 'bg-purple-50 border-purple-200';
      case 'scaling':
        return 'bg-orange-50 border-orange-200';
      default:
        return 'bg-yellow-50 border-yellow-200';
    }
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800'
    };

    const icons = {
      high: <AlertTriangle className="h-3 w-3 mr-1" />,
      medium: <Clock className="h-3 w-3 mr-1" />,
      low: <CheckCircle className="h-3 w-3 mr-1" />
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[priority]}`}>
        {icons[priority]}
        {priority.charAt(0).toUpperCase() + priority.slice(1)} Priority
      </span>
    );
  };

  const getImplementationBadge = (implementation) => {
    const colors = {
      Easy: 'bg-green-100 text-green-800',
      Medium: 'bg-yellow-100 text-yellow-800',
      Hard: 'bg-red-100 text-red-800'
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[implementation]}`}>
        {implementation}
      </span>
    );
  };

  const totalPotentialSavings = insights.reduce((sum, insight) => sum + insight.potentialSaving, 0);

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
        <h1 className="text-3xl font-bold text-gray-900">Optimization Insights</h1>
        <p className="text-gray-600">AI-powered recommendations to optimize your costs and performance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Potential Savings</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(totalPotentialSavings)}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-full">
              <TrendingDown className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">Up to {((totalPotentialSavings / 125000) * 100).toFixed(1)}% cost reduction</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Recommendations</p>
              <p className="text-2xl font-bold text-blue-600">{insights.length}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-full">
              <Lightbulb className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">Ready for implementation</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">High Priority Items</p>
              <p className="text-2xl font-bold text-red-600">
                {insights.filter(i => i.priority === 'high').length}
              </p>
            </div>
            <div className="bg-red-50 p-3 rounded-full">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">Requires immediate attention</p>
        </div>
      </div>

      {/* Insights List */}
      <div className="space-y-6">
        {insights.map((insight) => (
          <div key={insight.id} className={`card border-l-4 ${getTypeColor(insight.type)}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="flex-shrink-0 mt-1">
                  {getTypeIcon(insight.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{insight.title}</h3>
                    {getPriorityBadge(insight.priority)}
                    {getImplementationBadge(insight.implementation)}
                  </div>
                  <p className="text-gray-600 mb-4">{insight.description}</p>
                  
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">Potential Savings:</span>
                      <span className="text-lg font-semibold text-green-600">
                        {formatCurrency(insight.potentialSaving)}
                      </span>
                      <span className="text-sm text-gray-500">
                        ({insight.savingPercentage}%)
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">Implementation:</span>
                      <span className="text-sm font-medium text-gray-700">{insight.implementation}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 ml-4">
                <button className="btn-primary">
                  Implement
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Implementation Guide */}
      <div className="card mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Implementation Priority Guide</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-red-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span className="font-medium text-red-800">High Priority</span>
            </div>
            <p className="text-sm text-red-700">
              Immediate cost impact. Should be implemented within 1-2 weeks.
            </p>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="h-5 w-5 text-yellow-600" />
              <span className="font-medium text-yellow-800">Medium Priority</span>
            </div>
            <p className="text-sm text-yellow-700">
              Moderate impact. Plan for implementation within 1-2 months.
            </p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="font-medium text-green-800">Low Priority</span>
            </div>
            <p className="text-sm text-green-700">
              Long-term optimization. Can be scheduled for next quarter.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights; 