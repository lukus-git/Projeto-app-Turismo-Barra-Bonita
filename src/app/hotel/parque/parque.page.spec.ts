import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ParquePage } from './parque.page';

describe('ParquePage', () => {
  let component: ParquePage;
  let fixture: ComponentFixture<ParquePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ParquePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
