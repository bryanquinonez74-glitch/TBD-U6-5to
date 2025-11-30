import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { ApiService, Producto } from '../services/product.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
})
export class ProductosComponent implements OnInit {

  displayedColumns = ['id', 'nombre', 'precio', 'acciones'];
  dataSource: Producto[] = [];

  nuevo: Producto = { nombre: '', precio: 0 };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar() {
    this.api.getProductos().subscribe(r => this.dataSource = r);
  }

  agregar() {
    if (!this.nuevo.nombre || this.nuevo.precio <= 0) return;

    this.api.saveProducto(this.nuevo).subscribe(() => {
      this.nuevo = { nombre: '', precio: 0 };
      this.cargar();
    });
  }

  eliminar(id: number) {
    this.api.deleteProducto(id).subscribe(() => this.cargar());
  }
}
