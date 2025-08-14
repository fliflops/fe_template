import React from 'react'
import {createBarcodeType, createBarcodeSchema} from '../../types';
import { yupResolver } from '@hookform/resolvers/yup';
import {useForm} from 'react-hook-form';
import { Form, FormField } from '@/components/ui/form';
import FormInput from '@/components/form/FormInput';
import FormAPISelect from '@/components/form/FormAPISelect';
import { Button } from '@/components/ui/button'

const defaultValues: createBarcodeType = {
    location: null,
    barcode_count: 0
}

interface BarcodeFormProps {

}



const BarcodeForm: React.FC<BarcodeFormProps> = () => {
    const form = useForm<createBarcodeType>({
        resolver: yupResolver(createBarcodeSchema),
        defaultValues
    })
    
    return (
    <Form {...form}>
        <form className='flex flex-col gap-2' onSubmit={form.handleSubmit(()=>{})}>
            <FormAPISelect
                label='Location'
                type='role'
                control={form.control}
                name='location'
                placeholder='Select Location'
            />
            <FormField
                control={form.control}
                name='barcode_count'
                render={({field}) => (
                    <FormInput type='number' {...field} label='Number of Barcodes' placeholder='Number of Barcodes' />
                )}
            />
            <div className='flex justify-end'>
                <Button type='submit'>Generate</Button>
            </div>
        </form>
    </Form>
    )
}

export default BarcodeForm