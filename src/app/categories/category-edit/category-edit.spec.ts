import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { CategoryService } from '../category-service';
import { CategoryEdit } from './category-edit';

describe('CategoryEdit', () => {
  it('loads the existing category', async () => {
    const category = {
      CategoryID: 1,
      CategoryName: 'Beverages',
      Description: 'Soft drinks',
    };

    TestBed.configureTestingModule({
      imports: [CategoryEdit],
      providers: [
        {
          provide: CategoryService,
          useValue: { getCategory: () => of(category) },
        },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: convertToParamMap({ id: '1' }) },
          },
        },
      ],
    });

    const fixture = TestBed.createComponent(CategoryEdit);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.categoryName).toBe('Beverages');
    expect(fixture.componentInstance.description).toBe('Soft drinks');
  });
});