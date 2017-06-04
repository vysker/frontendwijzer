import { TechnologyPropertyDefinition } from '../shared/technology-property-definition';
import { AnswerOption } from './answer-option';

export class Answer {
  property: TechnologyPropertyDefinition;
  value: AnswerOption;

  constructor(property: TechnologyPropertyDefinition, option: AnswerOption) {
    this.property = property;
    this.value = option;
  }
}