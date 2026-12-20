import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { ProductsList } from './products-list';

describe('ProductsList', () => {
  let component: ProductsList;
  let fixture: ComponentFixture<ProductsList>;
  let productsResponse: Subject<{ products: Product[] }>;

  beforeEach(async () => {
    productsResponse = new Subject<{ products: Product[] }>();

    await TestBed.configureTestingModule({
      imports: [ProductsList],
      providers: [
        {
          provide: ProductService,
          useValue: { getProducts: () => productsResponse.asObservable() },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should stop loading and show products when the response arrives', async () => {
    expect(fixture.nativeElement.textContent).toContain('Loading products...');

    productsResponse.next({
      products: [
        {
          id: 1,
          title: 'Test product',
          description: 'A test product',
          price: 10,
          category: 'test',
          rating: 4,
          stock: 5,
          thumbnail: 'test.jpg',
        },
      ],
    });
    productsResponse.complete();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Test product');
    expect(fixture.nativeElement.textContent).not.toContain('Loading products...');
  });
});
