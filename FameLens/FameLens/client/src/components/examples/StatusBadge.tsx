import StatusBadge from '../StatusBadge';

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      <StatusBadge status="celebrity" />
      <StatusBadge status="cult" />
      <StatusBadge status="creator" />
      <StatusBadge status="smallCreator" />
      <StatusBadge status="regular" />
    </div>
  );
}