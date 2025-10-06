import { Component } from '@angular/core';
import { Product } from '../../models/product-model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-all-product',
  imports: [RouterModule],
  templateUrl: './all-product.html',
  styleUrl: './all-product.scss'
})
export class AllProduct {
  products: Product[] = [
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      category: 'Electronics',
      price: 299,
      originalPrice: 399,
      rating: 4.8,
      reviewCount: 124,
      image: 'images/hero-shopping.jpg',
      badge: {
        text: 'Best Seller',
        type: 'best-seller'
      },
      link: '/product'
    },
    {
      id: 2,
      name: 'Smart Fitness Watch',
      category: 'Electronics',
      price: 199,
      originalPrice: 249,
      rating: 4.6,
      reviewCount: 89,
      image: 'images/hero-shopping.jpg',
      badge: {
        text: 'New',
        type: 'new'
      },
      link: '/product'
    },
    {
      id: 3,
      name: 'Wireless Bluetooth Speaker',
      category: 'Electronics',
      price: 149,
      originalPrice: 199,
      rating: 4.7,
      reviewCount: 156,
      image: 'images/hero-shopping.jpg',
      badge: {
        text: '-25%',
        type: 'discount',
        discount: 25
      },
      link: '/product'
    },
    {
      id: 4,
      name: 'Gaming Mechanical Keyboard',
      category: 'Gaming',
      price: 179,
      originalPrice: 229,
      rating: 4.9,
      reviewCount: 203,
      image: 'images/hero-shopping.jpg',
      badge: {
        text: 'Featured',
        type: 'featured'
      },
      link: '/product'
    }
  ];

  // Helper method to generate star rating
  getStarRating(rating: number): string[] {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('fa-solid fa-star');
    }
    
    if (hasHalfStar) {
      stars.push('fa-regular fa-star-half-stroke');
    }
    
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push('fa-regular fa-star');
    }
    
    return stars;
  }
}
