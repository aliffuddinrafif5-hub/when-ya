
import type { Merchant } from '../types/merchant';
import StatusBadge from './statusbadge';
import { formatMinOrder } from '../utils/merchantFormat';

interface MerchantCardProps {
    merchant: Merchant;
}

export default function MerchantCard({ merchant }: MerchantCardProps) {
    const tierLabel = {
        verified: 'Verified',
        unggulan: 'Unggulan',
        reguler: 'Reguler',
    };

    const tierVariant = {
        verified: 'success',
        unggulan: 'warning',
        reguler: 'neutral',
    } as const;

    return (
        <article
            className={`merchant-card ${merchant.is_open ? '' : 'merchant-closed'
                }`}
        >
            <h3>{merchant.name}</h3>

            <p>Kota: {merchant.city}</p>

            <p>⭐ {merchant.rating}</p>

            <p>{formatMinOrder(merchant.min_order)}</p>

            <div className="merchant-badges">
                <StatusBadge
                    label={merchant.is_open ? 'Buka' : 'Tutup'}
                    variant={merchant.is_open ? 'success' : 'danger'}
                />

                <StatusBadge
                    label={tierLabel[merchant.tier]}
                    variant={tierVariant[merchant.tier]}
                />
            </div>

            {merchant.promo_text && (
                <div className="merchant-promo">
                    <p>{merchant.promo_text}</p>
                </div>
            )}
        </article>
    );
}