import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Producto } from './services/product.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  api = inject(ApiService);

  productos: Producto[] = [];
  nuevoProducto: Producto = { nombre: '', precio: 0 };
  productoEditando: Producto | null = null;

  constructor() {
    this.cargarProductos();
  }

  // Cargar productos desde la API
  cargarProductos() {
    this.api.getProductos().subscribe(data => {
      this.productos = data;
    });
  }

  // Agregar o actualizar producto
  agregar() {
    if (!this.nuevoProducto.nombre || this.nuevoProducto.precio <= 0) {
      alert("Llena los campos correctamente");
      return;
    }

    if (this.productoEditando) {
      // Actualizar producto existente
      this.productoEditando.nombre = this.nuevoProducto.nombre;
      this.productoEditando.precio = this.nuevoProducto.precio;

      this.api.saveProducto(this.productoEditando).subscribe(() => {
        this.cargarProductos();
        this.productoEditando = null;
        this.nuevoProducto = { nombre: '', precio: 0 };
      });
    } else {
      // Agregar nuevo producto
      this.api.saveProducto(this.nuevoProducto).subscribe(p => {
        this.productos.push(p);
        this.nuevoProducto = { nombre: '', precio: 0 };
      });
    }
  }

  // Cargar producto en formulario para editar
  editar(p: Producto) {
    this.productoEditando = p;
    this.nuevoProducto = { ...p };
  }

  // Eliminar producto
  eliminar(id: number) {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;

    this.api.deleteProducto(id).subscribe(() => {
      this.productos = this.productos.filter(pr => pr.id !== id);
    });
  }
}
