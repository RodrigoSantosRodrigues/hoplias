export const UI_ACTION_IDS = [
  'karyotype.segmentation',
  'karyotype.centromere',
  'karyotype.classification',
  'karyotype.list',
  'ideogram.editor',
  'ideogram.list',
];

export function hrefForUiAction(action) {
  if (!action || !action.id) return null;
  const karyotypeId = action.karyotypeId || '';
  const ideogramId = action.ideogramId || '';
  if (action.id === 'karyotype.list') return '/analysis/list-kariotype';
  if (action.id === 'ideogram.list') return '/analysis/list-ideogram';
  if (action.id === 'ideogram.editor') {
    return ideogramId ? `/analysis/data-editor?e=${ideogramId}` : '/analysis/data-editor';
  }
  if (action.id === 'karyotype.segmentation') {
    return `/analysis/editor?e=${karyotypeId}&step=segmentation`;
  }
  if (action.id === 'karyotype.centromere') {
    return `/analysis/editor?e=${karyotypeId}&step=centromere`;
  }
  if (action.id === 'karyotype.classification') {
    return `/analysis/editor?e=${karyotypeId}&step=classification`;
  }
  return null;
}

export function stepFlags(step) {
  if (step === 'segmentation') {
    return [{ type: 'ACTIVE_FIRST_STEP', activeFirstStep: true }];
  }
  if (step === 'centromere') {
    return [
      { type: 'ACTIVE_FIRST_STEP', activeFirstStep: true },
      { type: 'ACTIVE_SECOND_STEP', activeSecondStep: true },
    ];
  }
  if (step === 'classification') {
    return [
      { type: 'ACTIVE_FIRST_STEP', activeFirstStep: true },
      { type: 'ACTIVE_PRE_THIRD_STEP', activePreThirdStep: true },
      { type: 'ACTIVE_THIRD_STEP', activeThirdStep: true },
    ];
  }
  return [];
}
