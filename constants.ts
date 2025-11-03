
import { FormField, FormData } from './types';

export const INITIAL_FORM_DATA: FormData = {
  age: 52,
  sex: 1,
  cp: 0,
  trestbps: 125,
  chol: 212,
  fbs: 0,
  restecg: 1,
  thalach: 168,
  exang: 0,
  oldpeak: 1.0,
  slope: 2,
  ca: 2,
  thal: 3,
};

export const FORM_FIELDS: FormField[] = [
  { name: 'age', label: 'Age', type: 'number', placeholder: 'e.g., 52' },
  {
    name: 'sex',
    label: 'Sex',
    type: 'select',
    options: [
      { value: 1, label: 'Male' },
      { value: 0, label: 'Female' },
    ],
  },
  {
    name: 'cp',
    label: 'Chest Pain Type',
    type: 'select',
    options: [
      { value: 0, label: 'Typical Angina' },
      { value: 1, label: 'Atypical Angina' },
      { value: 2, label: 'Non-anginal Pain' },
      { value: 3, label: 'Asymptomatic' },
    ],
  },
  { name: 'trestbps', label: 'Resting Blood Pressure (mm Hg)', type: 'number', placeholder: 'e.g., 120' },
  { name: 'chol', label: 'Serum Cholesterol (mg/dl)', type: 'number', placeholder: 'e.g., 200' },
  {
    name: 'fbs',
    label: 'Fasting Blood Sugar > 120 mg/dl',
    type: 'select',
    options: [
      { value: 1, label: 'Yes' },
      { value: 0, label: 'No' },
    ],
  },
  {
    name: 'restecg',
    label: 'Resting Electrocardiographic Results',
    type: 'select',
    options: [
      { value: 0, label: 'Normal' },
      { value: 1, label: 'ST-T Wave Abnormality' },
      { value: 2, label: 'Left Ventricular Hypertrophy' },
    ],
  },
  { name: 'thalach', label: 'Maximum Heart Rate Achieved', type: 'number', placeholder: 'e.g., 150' },
  {
    name: 'exang',
    label: 'Exercise Induced Angina',
    type: 'select',
    options: [
      { value: 1, label: 'Yes' },
      { value: 0, label: 'No' },
    ],
  },
  { name: 'oldpeak', label: 'ST Depression Induced by Exercise', type: 'number', placeholder: 'e.g., 1.0' },
  {
    name: 'slope',
    label: 'Slope of Peak Exercise ST Segment',
    type: 'select',
    options: [
      { value: 0, label: 'Upsloping' },
      { value: 1, label: 'Flat' },
      { value: 2, label: 'Downsloping' },
    ],
  },
  {
    name: 'ca',
    label: 'Major Vessels Colored by Fluoroscopy',
    type: 'select',
    options: [
      { value: 0, label: '0' },
      { value: 1, label: '1' },
      { value: 2, label: '2' },
      { value: 3, label: '3' },
      { value: 4, label: '4' },
    ],
  },
  {
    name: 'thal',
    label: 'Thalassemia',
    type: 'select',
    options: [
      { value: 0, label: 'Unknown' },
      { value: 1, label: 'Normal' },
      { value: 2, label: 'Fixed Defect' },
      { value: 3, label: 'Reversible Defect' },
    ],
  },
];
