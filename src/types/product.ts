export type ProductStatus = "active" | "draft";

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    status: ProductStatus;
    merchant_name: string;
    category_id: number;
    creeated_at: string;
    sku: string;
}

