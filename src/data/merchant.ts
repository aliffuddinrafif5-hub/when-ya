
import type { Merchant } from '../types/merchant';

export const merchants: Merchant[] = [
    {
        id: 1,
        name: 'Kedai Kopi Senja',
        city: 'Yogyakarta',
        tier: 'verified',
        rating: 4.8,
        is_open: true,
        min_order: 50000,
        promo_text: 'Diskon 10% min. belanja 50rb',
    },
    {
        id: 2,
        name: 'Warung Makan Bu Sari',
        city: 'Magelang',
        tier: 'unggulan',
        rating: 4.7,
        is_open: true,
        min_order: 0,
    },
    {
        id: 3,
        name: 'Toko Roti Makmur',
        city: 'Semarang',
        tier: 'reguler',
        rating: 3.8,
        is_open: false,
        min_order: 20000,
    },
    {
        id: 4,
        name: 'Bakso Pak Budi',
        city: 'Solo',
        tier: 'reguler',
        rating: 3.5,
        is_open: true,
        min_order: 15000,
        promo_text: 'Gratis es teh untuk pembelian tertentu',
    },
    {
        id: 5,
        name: 'Ayam Geprek Mantap',
        city: 'Magelang',
        tier: 'verified',
        rating: 4.9,
        is_open: true,
        min_order: 25000,
    },
];
