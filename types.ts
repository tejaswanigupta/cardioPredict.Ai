
export interface FormData {
  [key: string]: string | number;
  age: number;
  sex: number;
  cp: number;
  trestbps: number;
  chol: number;
  fbs: number;
  restecg: number;
  thalach: number;
  exang: number;
  oldpeak: number;
  slope: number;
  ca: number;
  thal: number;
}

export interface Prediction {
  riskLevel: 'Low' | 'Medium' | 'High';
  probability: number;
  explanation: string;
}

export type FormFieldType = 'number' | 'select';

export interface FormField {
  name: keyof FormData;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  options?: { value: number; label: string }[];
  description?: string;
}
