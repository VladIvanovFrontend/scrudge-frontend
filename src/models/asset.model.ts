import {z} from 'zod';

import {EMonths} from '~/entities/selects/months/model/constants';

export const AssetSchema = z.object({
    description: z.string(),
    value: z.number(),
    newValue: z.number().optional(),
    difference: z.number(),
    growthIndex: z.number(),
    type: z.string(),
});

export type TAsset = z.infer<typeof AssetSchema>;

export enum EAssetUpdateOperation {
    Add = 'ADD',
    Subtract = 'SUBTRACT',
    Set = 'SET'
}

export interface IAssetUpdateRequest {
    type: string;
    worth: number;
    year: number;
    month: EMonths;
    operation: EAssetUpdateOperation;
}
