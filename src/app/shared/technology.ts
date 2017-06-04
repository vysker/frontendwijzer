import { TechnologyProperty } from './technology-property';
import { TechnologyPropertyDefinition } from './technology-property-definition';

export class Technology {
  name: string;
  description: string;
  properties: TechnologyProperty[] = [];

  constructor(name: string, description: string, properties?: TechnologyProperty[]) {
    this.name = name;
    this.description = description;
    this.properties = properties;
  }

  getPropertyInfo(property: TechnologyPropertyDefinition): string {
    for (let prop of this.properties) {
      if (prop.definition == property) {
        return prop.info;
      }
    }

    return 'Geen informatie beschikbaar';
  }
}
