import { TestBed } from '@angular/core/testing';

import { Actualites } from './actualites';

describe('Actualites', () => {
  let service: Actualites;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Actualites);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
