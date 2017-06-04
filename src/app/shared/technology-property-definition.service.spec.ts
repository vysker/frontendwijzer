import { TestBed, inject } from '@angular/core/testing';

import { TechnologyPropertyDefinitionService } from './technology-property-definition.service';

describe('TechnologyPropertyDefinitionService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TechnologyPropertyDefinitionService]
    });
  });

  it('should ...', inject([TechnologyPropertyDefinitionService], (service: TechnologyPropertyDefinitionService) => {
    expect(service).toBeTruthy();
  }));
});
