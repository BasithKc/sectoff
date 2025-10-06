import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { Product } from '../../models/product-model';
import { Category } from '../../models/categroy-model';

@Component({
  selector: 'app-home',
  imports: [RouterModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  categories: Category[] = [
    {
      id: 1,
      name: 'Electronics',
      description: 'Latest gadgets & tech',
      itemCount: 150,
      icon: 'fa-mobile-screen',
      iconClass: 'icon-blue',
      link: '#'
    },
    {
      id: 2,
      name: 'Fashion',
      description: 'Trendy clothing & accessories',
      itemCount: 230,
      icon: 'fa-shirt',
      iconClass: 'icon-pink',
      link: '#'
    },
    {
      id: 3,
      name: 'Home & Living',
      description: 'Beautiful home essentials',
      itemCount: 180,
      icon: 'fa-house',
      iconClass: 'icon-green',
      link: '#'
    },
    {
      id: 4,
      name: 'Gaming',
      description: 'Games & accessories',
      itemCount: 95,
      icon: 'fa-gamepad',
      iconClass: 'icon-purple',
      link: '#'
    },
    {
      id: 5,
      name: 'Fitness & Sports',
      description: 'Active lifestyle gear',
      itemCount: 120,
      icon: 'fa-dumbbell',
      iconClass: 'icon-orange',
      link: '#'
    },
    {
      id: 6,
      name: 'Books & Media',
      description: 'Knowledge & entertainment',
      itemCount: 75,
      icon: 'fa-bookmark',
      iconClass: 'icon-info',
      link: '#'
    }
  ];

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
