export class AnswerOption {
  label: string;
  value: number;
}

export const DEFAULT_ANSWER_OPTIONS: AnswerOption[] = [
  {
    label: 'Niet belangrijk',
    value: 0
  },
  {
    label: 'Nice-to-have',
    value: 1
  },
  {
    label: 'Belangrijk',
    value: 2
  },
  {
    label: 'Essentieel',
    value: 3
  }
];
