'use client'
import {ColumnDef, getCoreRowModel} from "@tanstack/table-core";
import {BusketInt} from "@/app/interfaces/busket";
import Image from "next/image";
import {Badge} from "@/components/ui/badge";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";
import {flexRender, useReactTable} from "@tanstack/react-table";
import {Input} from "@/components/ui/input";
import {useState} from "react";
import {DropdownMenu, DropdownMenuContent, DropdownMenuTrigger} from "@/components/ui/dropdown-menu";
import {Button} from "@/components/ui/button";

const columns: ColumnDef<BusketInt>[] = [
    {
        accessorKey: 'product_imageUrl',
        header: 'Product image',
        cell: ({row}) => <Image src={row.original.product_imageUrl} alt={row.original.product_name} width={42}
                                height={42}/>

    },
    {
        accessorKey: 'product_name',
        header: 'Product name',
        cell: ({row}) => <h1 className='text-lg font-bold'>{row.original.product_name}</h1>
    },
    {
        accessorKey: 'product_description',
        header: 'Product description',
    },
    {
        accessorKey: 'product_MonthlyPrice',
        header: 'Monthly price',
    },
    {
        accessorKey: 'product_YearlyPrice',
        header: 'Yearly price',
    },
    {
        accessorKey: 'created_at',
        header: 'Created at',
    },
    {
        accessorKey: 'closed_at',
        header: 'Closed at'
    },
    {
        accessorKey: 'product_status',
        header: 'Status',
        cell: ({row}) => <Badge
            className={` ${row.original.product_status === 'pending' ? 'text-badge-text-pending bg-badge-bg-pending' : row.original.product_status === 'closed' ? 'text-badge-text-cancelled bg-badge-bg-cancelled' : 'text-badge-text-submitted bg-badge-bg-submitted'}`}>{row.original.product_status}</Badge>
    },
    {
        accessorKey: 'actions',
        header: 'actions',
        cell: ({row}) => (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button size='icon'>:</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>

                </DropdownMenuContent>
            </DropdownMenu>
        )
    }

]
export const DatatableCart = ({data}: { data: BusketInt[] }) => {
    const [globalFilter, setGlobalFilter] = useState("");
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        manualFiltering: true,


    })
    // useEffect(() => {
    //     table.setGlobalFilter(globalFilter)
    //     table.getColumn('product_name')?.setFilterValue(globalFilter);
    // }, [globalFilter, setGlobalFilter, table]);
    return (
        <main>
            <div className='flex justify-between'>
                <Input className='w-1/4' placeholder='search here'
                       value={globalFilter}
                       onChange={(e) => setGlobalFilter(e.target.value)}/>
            </div>
            <Table>
                <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <TableHead key={header.id}>
                                    {header.isPlaceholder
                                        ? null
                                        : flexRender(header.column.columnDef.header, header.getContext())}
                                </TableHead>
                            ))}
                        </TableRow>

                    ))}
                </TableHeader>
                <TableBody>
                    {table.getFilteredRowModel().rows.map((row) => (
                        <TableRow key={row.id} className='h-20'>
                            {row.getVisibleCells().map(cell => (
                                <TableCell key={cell.id}>
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </main>
    );
};