export type ServiceKind =
  | 'tree-removal'
  | 'crown-pruning'
  | 'stump-grinding'
  | 'storm-cleanup'
  | 'lot-clearing';

export type TreeSizeTier = 'small' | 'medium' | 'large';

export interface EstimateInput {
  service: ServiceKind;
  quantity: number;
  size: TreeSizeTier;
  nearStructures: boolean;
  haulDebris: boolean;
  emergencyDispatch: boolean;
}

export interface EstimateRange {
  low: number;
  high: number;
  serviceLabel: string;
  sizeLabel: string;
  summaryText: string;
}

const SERVICE_BASE_COSTS: Record<ServiceKind, Record<TreeSizeTier, [number, number]>> = {
  'tree-removal': {
    small: [325, 525],
    medium: [650, 1050],
    large: [1250, 2100],
  },
  'crown-pruning': {
    small: [185, 310],
    medium: [350, 580],
    large: [620, 980],
  },
  'stump-grinding': {
    small: [120, 195],
    medium: [210, 340],
    large: [350, 560],
  },
  'storm-cleanup': {
    small: [275, 450],
    medium: [525, 875],
    large: [950, 1650],
  },
  'lot-clearing': {
    small: [450, 750],
    medium: [850, 1450],
    large: [1550, 2600],
  },
};

export const SERVICE_LABELS: Record<ServiceKind, string> = {
  'tree-removal': 'Tree Removal',
  'crown-pruning': 'Trimming & Crown Pruning',
  'stump-grinding': 'Stump Grinding',
  'storm-cleanup': 'Storm Cleanup',
  'lot-clearing': 'Lot & Brush Clearing',
};

export const SIZE_LABELS: Record<TreeSizeTier, string> = {
  small: 'Under 25 ft (Small)',
  medium: '25–45 ft (Medium)',
  large: '45+ ft (Large Canopy)',
};

function roundToNearest25(value: number): number {
  return Math.round(value / 25) * 25;
}

export function calculateEstimateRange(input: EstimateInput): EstimateRange {
  const safeQuantity = Math.max(1, Math.min(20, Math.round(input.quantity || 1)));
  const [baseLow, baseHigh] = SERVICE_BASE_COSTS[input.service][input.size];

  // Multi-tree efficiency discount: each additional unit after the first saves ~12%
  const quantityMultiplier = safeQuantity === 1 ? 1 : 1 + (safeQuantity - 1) * 0.88;

  let riskMultiplier = 1;
  if (input.nearStructures) {
    riskMultiplier += 0.18;
  }
  if (input.emergencyDispatch) {
    riskMultiplier += 0.22;
  }

  const haulFlatPerUnit = input.haulDebris ? (input.service === 'stump-grinding' ? 65 : 95) : 0;

  const low = roundToNearest25(baseLow * quantityMultiplier * riskMultiplier + haulFlatPerUnit * safeQuantity);
  const high = roundToNearest25(baseHigh * quantityMultiplier * riskMultiplier + haulFlatPerUnit * safeQuantity);

  const serviceLabel = SERVICE_LABELS[input.service];
  const sizeLabel = SIZE_LABELS[input.size];

  const modifiers: string[] = [];
  if (input.nearStructures) modifiers.push('Near roof/lines');
  if (input.haulDebris) modifiers.push('Full haul-off & raking');
  if (input.emergencyDispatch) modifiers.push('Priority storm response');

  const unitWord = input.service === 'stump-grinding'
    ? safeQuantity === 1 ? 'stump' : 'stumps'
    : input.service === 'lot-clearing'
      ? safeQuantity === 1 ? 'zone' : 'zones'
      : safeQuantity === 1 ? 'tree' : 'trees';

  const summaryParts = [
    `${serviceLabel} (${safeQuantity} ${unitWord}, ${sizeLabel})`,
    modifiers.length > 0 ? modifiers.join(', ') : 'Standard yard access',
    `Ballpark: $${low.toLocaleString('en-US')}–$${high.toLocaleString('en-US')}`,
  ];

  return {
    low,
    high,
    serviceLabel,
    sizeLabel,
    summaryText: summaryParts.join(' · '),
  };
}
