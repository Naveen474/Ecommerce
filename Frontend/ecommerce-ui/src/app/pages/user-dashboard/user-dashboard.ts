import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './user-dashboard.html',
  styleUrls: ['./user-dashboard.css'],
})
export class UserDashboardComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];

  searchText: string = '';

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    }

    loadProducts(): void {
      this.productService.getProducts().subscribe({
        next: (data) => {
          this.products = data;
          this.filteredProducts = data;
        },
        error: (error) => {
          console.error(error);
        }
      });
    }

    searchProducts(): void { 
      const search = this.searchText.toLowerCase().trim();

      this.filteredProducts = this.products.filter(product => product.name.toLowerCase().includes(search)
      );
    }

    viewDetails(id: number): void {
      this.router.navigate(['/products', id]);
    }

}