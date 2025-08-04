import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackBookComponent } from './track-book.component';

describe('TrackBookComponent', () => {
  let component: TrackBookComponent;
  let fixture: ComponentFixture<TrackBookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackBookComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrackBookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
