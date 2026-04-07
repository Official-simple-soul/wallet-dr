type BadgeProps = {
  label: string;
  tone?: 'success' | 'warning' | 'neutral';
};

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{label}</span>;
}
