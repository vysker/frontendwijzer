import { Injectable } from '@angular/core';

import { MOCK_TECHNOLOGIES } from './mock-data';
import { Technology } from './technology';

@Injectable()
export class TechnologyService {
  technologies: Technology[] = [];

  constructor() {
    this.all();
  }

  all(): Technology[] {
    this.technologies = MOCK_TECHNOLOGIES;
    return this.technologies;
  }

}
