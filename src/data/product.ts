import type { Product } from '../types/product'

export const products: Product[] = [
    {
        id: 1,
        name: 'Keripik Tempe Original',
        description: 'Keripik tempe renyah tanpa pengawet, kemasan 250 gram.',
        price: 18000,
        stock: 120,
        status: 'active',
        category_id: 1,
        merchant_name: 'Dapur Bu Sari',
        creeated_at: '2026-01-12T08:00:00Z',
        sku: '01'
    },
    {
        id: 5,
        name: 'Kerudung Segi Empat Motif',
        description: 'Kerudung voal segi empat, motif bunga.',
        price: 65000,
        stock: 0,
        status: 'active',
        category_id: 3,
        merchant_name: 'Butik Kirana',
        creeated_at: '2026-02-25T09:00:00Z',
        sku: '02'
    },
    {
        id: 3,
        name: 'Brownies Kukus Cokelat',
        description: 'Brownies kukus lembut, satu loyang isi 8 potong.',
        price: 35000,
        stock: 25,
        status: 'draft',
        category_id: 1,
        merchant_name: 'Kue Mbak Rina',
        creeated_at: '2026-01-20T10:00:00Z',
        sku: '03'
    },
]