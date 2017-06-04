import { MOCK_TECHNOLOGY_PROPERTY_DEFINITIONS } from './mock-data';
import { Injectable } from '@angular/core';

import { TechnologyPropertyDefinition } from './technology-property-definition';

@Injectable()
export class TechnologyPropertyDefinitionService {
  properties: TechnologyPropertyDefinition[] = [];

  constructor() {
    this.all();
  }

  all(): TechnologyPropertyDefinition[] {
    this.properties = MOCK_TECHNOLOGY_PROPERTY_DEFINITIONS;
    return this.properties;
  }

}
