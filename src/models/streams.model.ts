import {z} from 'zod';

import {EMonths} from '~/entities/selects/months/model/constants';

export const StreamSchema = z.object({
    description: z.string(),
    difference: z.number().optional(),
    value: z.number(),
    plusValue: z.number().optional(),
    type: z.string(),
});

export type TStream = z.infer<typeof StreamSchema>;

export enum EStreamsUpdateOperation {
    Add = 'ADD',
    Subtract = 'SUBTRACT',
}

export interface IStreamsUpdateRequest {
    type: string;
    worth: number;
    year: number;
    month: EMonths;
    operation: EStreamsUpdateOperation;
}
