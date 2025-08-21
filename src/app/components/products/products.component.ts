import { Component } from '@angular/core';
import { ProductsService } from 'src/app/services/products.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  products: any[] = []
  constructor(private productsService: ProductsService) { }
  ngOnInit(): void {
    this.getAllUsers()
  }

  getAllUsers() {
    this.productsService.getUsers().subscribe((data) => {
      this.products = data;
      console.log(this.products);
    })
  }
}
