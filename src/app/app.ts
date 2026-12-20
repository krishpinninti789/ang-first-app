import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MyComponent } from './components/my-component/my-component';
import { ProductsList } from './components/products-list/products-list';

@Component({
  imports: [RouterOutlet, MyComponent, ProductsList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ang-first-app');
}
