import { AddOn } from '../models/pricing';

export const ADD_ONS_MOCK: readonly AddOn[] = [
  {
    id: 'extra-seats',
    nameKey: 'pricing.addOns.extraSeats.name',
    descriptionKey: 'pricing.addOns.extraSeats.description',
    monthlyPrice: 12,
    unit: 'seat',
    quantity: 150,
    mrr: 1800,
  },
  {
    id: 'advanced-forecasting',
    nameKey: 'pricing.addOns.forecasting.name',
    descriptionKey: 'pricing.addOns.forecasting.description',
    monthlyPrice: 100,
    unit: 'workspace',
    quantity: 18,
    mrr: 1800,
  },
  {
    id: 'priority-support',
    nameKey: 'pricing.addOns.prioritySupport.name',
    descriptionKey: 'pricing.addOns.prioritySupport.description',
    monthlyPrice: 150,
    unit: 'workspace',
    quantity: 12,
    mrr: 1800,
  },
];
