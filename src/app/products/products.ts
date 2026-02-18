import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // needed for ngModel

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {

  // Products without images, but with categories
  products = [
    { name: 'Nirvana Shirt', price: 150, available: true, category: 'Clothing' },
    { name: 'Bohemian Rapsody Shirt', price: 99, available: true, category: 'Clothing' },
    { name: 'Westlife Shirt', price: 120, available: true, category: 'Clothing' },
    { name: 'Green Scarf', price: 150, available: false, category: 'Scarf' },
    { name: 'White Scarf', price: 150, available: true, category: 'Scarf' },
    { name: 'Pink Scarf', price: 150, available: false, category: 'Scarf' }
  ];

  cart: any[] = [];
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Clothing', 'Scarf'];

  // category
  get filteredProducts() {
    if (this.selectedCategory === 'All') return this.products;
    return this.products.filter(p => p.category === this.selectedCategory);
  }

  //ADD TO CART
  addToCart(product: any) {
    if (product.available) {
      this.cart.push(product);
      alert(`${product.name} added to cart!`);
    } else {
      alert(`${product.name} is Out of Stock!`);
    }
  }
  // Remove product from cart
  removeFromCart(index: number) {
    const removed = this.cart.splice(index, 1)[0];
    alert(`${removed.name} removed from cart!`);
  }

  // Total amount of cart
  get totalAmount() {
    return this.cart.reduce((sum, item) => sum + item.price, 0);
  }
}


