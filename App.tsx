
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import InputControl from './components/InputControl';
import SelectControl from './components/SelectControl';
import PredictionResult from './components/PredictionResult';
import Loader from './components/Loader';
import { FormData, Prediction } from './types';
import { FORM_FIELDS, INITIAL_FORM_DATA } from './constants';
import { predictHeartDisease } from './services/geminiService';

function App() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: e.target.type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const result = await predictHeartDisease(formData);
      setPrediction(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-800 mb-1">Patient Data</h2>
          <p className="text-slate-500 mb-6">Enter the patient's information to get a risk prediction.</p>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              {FORM_FIELDS.map((field) =>
                field.type === 'select' ? (
                  <SelectControl
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleInputChange}
                    options={field.options!}
                  />
                ) : (
                  <InputControl
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    type={field.type}
                    value={formData[field.name]}
                    onChange={handleInputChange}
                    placeholder={field.placeholder}
                  />
                )
              )}
            </div>
            <div className="mt-8 text-right">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors duration-150"
                >
                    {isLoading ? <Loader /> : 'Predict Risk'}
                </button>
            </div>
          </form>
        </div>

        {error && (
            <div className="mt-8 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded-r-lg">
                <p className="font-bold">Error</p>
                <p>{error}</p>
            </div>
        )}

        {prediction && <PredictionResult prediction={prediction} />}

      </main>
      <Footer />
    </div>
  );
}

export default App;
