export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    originalPrice?: number;
    rating: number;
    reviewCount: number;
    image: string;
    badge?: {
        text: string;
        type: 'best-seller' | 'new' | 'discount' | 'featured';
        discount?: number;
    };
    link: string;
}