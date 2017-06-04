import { Component, OnInit } from '@angular/core';

import { Answer } from './answer';
import { AnswerOption, DEFAULT_ANSWER_OPTIONS } from './answer-option';
import { Technology } from '../shared/technology';
import { TechnologyService } from '../shared/technology.service';
import { TechnologyPropertyDefinition } from '../shared/technology-property-definition';
import { TechnologyPropertyDefinitionService } from '../shared/technology-property-definition.service';

import { MOCK_TECHNOLOGIES } from '../shared/mock-data';

@Component({
  selector: 'questionnaire',
  templateUrl: './questionnaire.component.html',
  styleUrls: ['./questionnaire.component.css']
})
export class QuestionnaireComponent implements OnInit {
  answers: Answer[] = [];
  answerOptions: AnswerOption[] = DEFAULT_ANSWER_OPTIONS;
  questionPointer: number = 0;
  infoDrawerExpanded: boolean = false;

  constructor(
    private technologyService: TechnologyService,
    private propertyService: TechnologyPropertyDefinitionService
    ) { }

  ngOnInit() { }

  answer(property: TechnologyPropertyDefinition, option: AnswerOption): void {
    this.answers[property.id] = new Answer(property, option);
    this.next();
  }

  hasPrevious(): boolean {
    return this.questionPointer - 1 > -1;
  }

  hasNext(): boolean {
    return this.questionPointer + 1 < this.propertyService.properties.length;
  }

  previous(): void {
    if (this.hasPrevious()) {
      this.questionPointer--;
    }
  }

  next(): void {
    if (this.hasNext()) {
      this.questionPointer++;
    }
  }

  toggleInfoDrawer(): void {
    this.infoDrawerExpanded = !this.infoDrawerExpanded;
  }

}
