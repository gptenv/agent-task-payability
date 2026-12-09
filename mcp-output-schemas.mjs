import { z } from 'zod';
export const comparisonOutputs = { assess_agent_task_payability: z.record(z.string(), z.json()) };
