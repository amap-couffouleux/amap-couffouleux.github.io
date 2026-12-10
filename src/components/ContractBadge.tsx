import { Badge } from './ui';
import type { CollectionEntry } from 'astro:content';
import { colors } from '~/lib/colors';

function getColor(index: number) {
  const colorsArray = Object.values(colors);
  return colorsArray[index * 2];
}

// `position` is the contract index among enabled contracts; it picks the badge color.
// It is passed in because `astro:content` can't be imported in client components.
export function ContractBadge({ contract, position }: { contract: CollectionEntry<'contracts'>; position: number }) {
  return (
    <Badge size="sm" variant="solid" color="white" style={{ background: getColor(position) }}>
      {contract.data.icon} {contract.data.title}
    </Badge>
  );
}
