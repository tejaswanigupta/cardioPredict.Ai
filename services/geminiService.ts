
import { GoogleGenAI, Type } from "@google/genai";
import { FormData, Prediction } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const predictionSchema = {
  type: Type.OBJECT,
  properties: {
    riskLevel: {
      type: Type.STRING,
      enum: ['Low', 'Medium', 'High'],
      description: 'The predicted risk level for heart disease.'
    },
    probability: {
      type: Type.NUMBER,
      description: 'The probability of having heart disease, from 0 to 100.'
    },
    explanation: {
      type: Type.STRING,
      description: 'A brief explanation of the key factors influencing the prediction.'
    }
  },
  required: ['riskLevel', 'probability', 'explanation']
};

export const predictHeartDisease = async (formData: FormData): Promise<Prediction> => {
  const model = 'gemini-2.5-pro';

  const systemInstruction = `You are an expert AI medical assistant specializing in cardiovascular health. 
  Your task is to predict the likelihood of heart disease based on the provided patient data.
  Analyze the data and provide a prediction with a risk level, a percentage probability, and a concise explanation.
  Your response MUST be in JSON format and adhere to the provided schema. Do not output markdown.`;
  
  const prompt = `
    Please predict the risk of heart disease for a patient with the following data:
    - Age: ${formData.age}
    - Sex: ${formData.sex === 1 ? 'Male' : 'Female'}
    - Chest Pain Type (cp): ${formData.cp} (0=Typical Angina, 1=Atypical Angina, 2=Non-anginal Pain, 3=Asymptomatic)
    - Resting Blood Pressure (trestbps): ${formData.trestbps} mm Hg
    - Serum Cholesterol (chol): ${formData.chol} mg/dl
    - Fasting Blood Sugar > 120 mg/dl (fbs): ${formData.fbs === 1 ? 'Yes' : 'No'}
    - Resting ECG Results (restecg): ${formData.restecg} (0=Normal, 1=ST-T Wave Abnormality, 2=Left Ventricular Hypertrophy)
    - Max Heart Rate Achieved (thalach): ${formData.thalach}
    - Exercise Induced Angina (exang): ${formData.exang === 1 ? 'Yes' : 'No'}
    - ST Depression (oldpeak): ${formData.oldpeak}
    - Slope of Peak Exercise ST Segment (slope): ${formData.slope} (0=Upsloping, 1=Flat, 2=Downsloping)
    - Number of Major Vessels (ca): ${formData.ca}
    - Thalassemia (thal): ${formData.thal} (0=Unknown, 1=Normal, 2=Fixed Defect, 3=Reversible Defect)

    Based on this data, provide the heart disease risk prediction.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: predictionSchema,
        temperature: 0.2,
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);
    
    // Validate the result shape
    if (result && typeof result.riskLevel === 'string' && typeof result.probability === 'number' && typeof result.explanation === 'string') {
        return result as Prediction;
    } else {
        throw new Error("Invalid response format from API.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get a prediction. The AI model may be temporarily unavailable.");
  }
};
