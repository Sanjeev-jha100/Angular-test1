import { TestBed } from '@angular/core/testing';

import { Servive } from './servive';

describe('Servive', () => {
  let service: Servive;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Servive);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
