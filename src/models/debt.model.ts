import {z} from 'zod';

import {EMonths} from '~/entities/selects/months/model/constants';

export interface ICreateDebtRequest {
    name: string;
    totalAmount: number;
    paidAmount: number;
    year: number;
    month: EMonths;
}

export interface IAddDebtPaymentRequest {
    id: number;
    amount: number;
    year: number;
    month: EMonths;
}

export const DebtSchema = z.object({
    id: z.number(),
    name: z.string(),
    totalAmount: z.number(),
    paidAmount: z.number(),
    year: z.number(),
    month: z.nativeEnum(EMonths),
    type: z.string().optional(),
});

export type TDebt = z.infer<typeof DebtSchema>;
