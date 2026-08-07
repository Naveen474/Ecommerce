import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ChangeDetectorRef} from "@angular/core";

import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboardComponent implements OnInit {

  products: Product[] = [];

  searchText ='';

  newProduct: Product = {
    name: '',
    price: 0,
    description: '',
    imageUrl: ''
  };

  constructor(private productService: ProductService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts()
      .subscribe(data => {

        console.log(data);

        this.products = data;

        this.cdr.detectChanges();
      });
  }

  addProduct() {

  if (this.editMode) {

    this.productService
      .updateProduct(
        this.editProductId!,
        this.newProduct
      )
      .subscribe(() => {

        alert('Product Updated');

        this.resetForm();

      });

  } else {

    this.productService
      .addProduct(this.newProduct)
      .subscribe(() => {

        alert('Product Added');

        this.resetForm();

      });
    }
  }

  resetForm() {

  this.newProduct = {
    name: '',
    price: 0,
    description: '',
    imageUrl: ''
  };

  this.editMode = false;

  this.editProductId = null;

  this.loadProducts();
  }

  deleteProduct(id: number) {
    this.productService.deleteProduct(id)
      .subscribe(() => {
        alert('Product Deleted');
        this.loadProducts();
        this.cdr.detectChanges();
      });
  }

  editMode = false;
  editProductId: number | null = null;


  editProduct(product: Product) {

  this.editMode = true;

  this.editProductId = product.id!;

  this.newProduct = { ...product };
  }

  filteredProducts() {

  return this.products.filter(product =>

    product.name
      .toLowerCase()
      .includes(
        this.searchText.toLowerCase()
      )

  );
}
}