import { Technology } from './technology';
import { TechnologyPropertyDefinition } from './technology-property-definition';

export const MOCK_TECHNOLOGY_PROPERTY_DEFINITIONS: TechnologyPropertyDefinition[] = [
  {
    id: 1,
    name: 'Server-side rendering',
    description: 'The ability to render html and page content on the server and serving it to the client.'
  },
  {
    id: 2,
    name: 'Computed properties',
    description: 'The ability to have component properties that are compositions of multiple variables or other properties.'
  },
  {
    id: 3,
    name: 'Opinionated',
    description: 'Whether the technology favors convention over configuration.'
  },
];

export const MOCK_TECHNOLOGIES: Technology[] = [
  new Technology('Angular', 'The Angular description', [
      {
        definition: MOCK_TECHNOLOGY_PROPERTY_DEFINITIONS[0],
        info: 'Only third-party support available',
        value: 0.2
      },
      {
        definition: MOCK_TECHNOLOGY_PROPERTY_DEFINITIONS[1],
        info: 'Not done this way. Observables are used instead.',
        value: 0
      },
      {
        definition: MOCK_TECHNOLOGY_PROPERTY_DEFINITIONS[2],
        info: 'Pretty opinionated. Offers you a lot of tools. But the modules are all swappable, so you can do your own thing if you want to.',
        value: 0.75
      }
    ]
  ),
  new Technology('React', 'The React description', [
      {
        definition: MOCK_TECHNOLOGY_PROPERTY_DEFINITIONS[0],
        info: 'Only third-party support available',
        value: 0.2
      },
      {
        definition: MOCK_TECHNOLOGY_PROPERTY_DEFINITIONS[1],
        info: 'Not such thing as computed properties for React. Uses state management instead.',
        value: 0
      },
      {
        definition: MOCK_TECHNOLOGY_PROPERTY_DEFINITIONS[2],
        info: 'Is very flexible. But also holds its vision very dearly.',
        value: 0.2
      },
    ]
  ),
];
