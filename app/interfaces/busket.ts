export interface BusketInt {
    userId: string | undefined,
    product_id: string,
    product_name: string,
    product_description: string,
    product_imageUrl: string,
    product_slogan: string,
    product_MonthlyPrice: number,
    product_YearlyPrice: number,
    product_status: 'pending' | 'submitted' | 'closed',
    created_at: string,
    closed_at: string,

}