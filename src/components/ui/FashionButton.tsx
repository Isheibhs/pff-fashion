import { Button } from '@astryxdesign/core/Button';
import { ArrowUpRight } from 'lucide-react';

interface FashionButtonProps {
  label: string;
  onClick: () => void;
  quiet?: boolean;
}

export function FashionButton({ label, onClick, quiet = false }: FashionButtonProps) {
  return (
    <Button
      label={label}
      variant={quiet ? 'secondary' : 'primary'}
      onClick={onClick}
      className={quiet ? 'campaign-button' : 'pff-action'}
      endContent={<ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />}
    />
  );
}

