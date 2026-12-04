
import type { Merchant } from '../types/merchant';
import MerchantCard from './merchantCard';

interface MerchantListProps {
    merchants: Merchant[];
}

export default function MerchantList({ merchants }: MerchantListProps) {
    const totalOpen = merchants.filter(
        (merchant) => merchant.is_open
    ).length;

    if (merchants.length === 0) {
        return (
            <p>Belum ada mitra UMKM yang terdaftar.</p>
        );
    }

    return (
        <section className="merchant-list">
            <h2>
                Menampilkan {merchants.length} mitra (
                {totalOpen} sedang buka)
            </h2>

            <div className="merchant-grid">
                {merchants.map((merchant) => (
                    <MerchantCard
                        key={merchant.id}
                        merchant={merchant}
                    />
                ))}
            </div>
        </section>
    );
}