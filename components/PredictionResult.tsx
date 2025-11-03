
import React from 'react';
import { Prediction } from '../types';

interface PredictionResultProps {
  prediction: Prediction | null;
}

const PredictionResult: React.FC<PredictionResultProps> = ({ prediction }) => {
  if (!prediction) {
    return null;
  }

  const { riskLevel, probability, explanation } = prediction;

  const getRiskColorClasses = () => {
    switch (riskLevel) {
      case 'High':
        return 'border-red-500 bg-red-50 text-red-800';
      case 'Medium':
        return 'border-yellow-500 bg-yellow-50 text-yellow-800';
      case 'Low':
        return 'border-green-500 bg-green-50 text-green-800';
      default:
        return 'border-slate-300 bg-slate-50 text-slate-800';
    }
  };

  const getRiskIndicatorColor = () => {
     switch (riskLevel) {
      case 'High':
        return 'bg-red-500';
      case 'Medium':
        return 'bg-yellow-500';
      case 'Low':
        return 'bg-green-500';
      default:
        return 'bg-slate-500';
    }
  }

  return (
    <div className={`mt-8 p-6 border-l-4 rounded-r-lg shadow-md transition-all duration-300 ease-in-out ${getRiskColorClasses()}`}>
        <div className="flex items-center mb-4">
             <div className={`w-3 h-3 rounded-full mr-3 ${getRiskIndicatorColor()}`}></div>
            <h3 className="text-xl font-bold">Prediction Result: <span className="font-extrabold">{riskLevel} Risk</span></h3>
        </div>
        
        <div className="text-center my-6">
            <p className="text-sm uppercase tracking-wider text-slate-500">Probability of Heart Disease</p>
            <p className="text-6xl font-bold my-2">{probability.toFixed(1)}%</p>
        </div>

        <div>
            <h4 className="font-semibold text-slate-700">AI-Generated Explanation</h4>
            <p className="mt-1 text-sm text-slate-600">
                {explanation}
            </p>
        </div>
    </div>
  );
};

export default PredictionResult;
