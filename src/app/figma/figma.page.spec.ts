import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FigmaPage } from './figma.page';

describe('FigmaPage', () => {
  let component: FigmaPage;
  let fixture: ComponentFixture<FigmaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FigmaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
