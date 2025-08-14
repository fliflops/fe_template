import React from 'react'
import {barcode} from '../../types'
import { ColumnDef } from '@tanstack/react-table';
import APITable from '@/components/table/APITable';

interface BarcodeTableProps {

}



const BarcodeTable: React.FC<BarcodeTableProps> = () => {
    
    const columns: ColumnDef<barcode>[] = [
        {
            header:'Barcode',
            accessorKey:'barcode'
        },
        {
            header:'Assigned?',
            accessorKey: 'assigned'
        },
        {
            header: 'Location',
            accessorKey: 'location'
        }
    ]
    
    return <>
       <APITable
            columns={columns}
            route='/barcode'
       />
    </>;
}

export default BarcodeTable