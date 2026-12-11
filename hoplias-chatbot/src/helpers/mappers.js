const priority = {
  null: 'Não definido',
  1: 'Muito baixa',
  2: 'Baixa',
  3: 'Média',
  4: 'Urgente',
  5: 'Muito urgente',
};

const status = {
  PLANNED: 'PLANEJAMENTO',
  PROGRESS: 'EM ANDAMENTO',
  CANCELED: 'CANCELADO',
  COMPLETED: 'REALIZADO',
};

const priorityfolder = [
  { label: '1 - Alta Prioridade', value: '1' },
  { label: '2 - Prioridade Média', value: '2' },
  { label: '3 - Prioridade Média', value: '3' },
  { label: '4 - Baixa Prioridade', value: '4' },
  { label: '5 - Baixa Prioridade', value: '5' },
];

export { priority, status, priorityfolder };
