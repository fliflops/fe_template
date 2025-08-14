import * as yup from 'yup';

export type barcode = {
    barcode: string;
    assigned: boolean;
    location: string;
    br_no: string;
}

export const createBarcodeSchema = yup.object({
    location: yup.object({
        label: yup.string().required(),
        value: yup.string().required() 
    }).nullable().notOneOf([null],'Required'),
    barcode_count: yup.number().min(1,'Mininum barcode to generate is 1') 
})

export type createBarcodeType = yup.InferType<typeof createBarcodeSchema>