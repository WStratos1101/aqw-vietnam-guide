import challengeAssets from '../../content/challenges/assets.json';
import assets from '../../data/aqw-assets.json';
import type { GameAsset } from '../../types/ultra';
import { Asset } from './Asset';

export function MonsterPortrait({ assetId, source, name, compact = false }: {
  assetId?: string;
  source: string;
  name: string;
  compact?: boolean;
}) {
  if (assetId) return <Asset id={assetId} label={name} compact={compact} />;

  const verified = assets.find(asset =>
    asset.entityType === 'monster' && asset.sourcePage === source &&
    asset.verificationStatus === 'verified' && asset.usageStatus === 'approved');
  const extra = challengeAssets.find(asset => asset.sourceUrl === source && asset.usageStatus === 'approved');
  return <Asset asset={extra as GameAsset | undefined}
    id={verified?.assetId || extra?.id || 'pending-monster'} label={name} compact={compact} />;
}
