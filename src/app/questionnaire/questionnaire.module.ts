import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { QuestionnaireRoutingModule } from './questionnaire-routing.module';
import { QuestionnaireComponent } from './questionnaire.component';
import { TechnologyService } from '../shared/technology.service';
import { TechnologyPropertyDefinitionService } from '../shared/technology-property-definition.service';

@NgModule({
  imports: [
    CommonModule,
    QuestionnaireRoutingModule
  ],
  declarations: [QuestionnaireComponent],
  providers: [TechnologyService, TechnologyPropertyDefinitionService]
})
export class QuestionnaireModule { }
