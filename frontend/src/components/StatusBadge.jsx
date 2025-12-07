import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const statusConfig = {
  wishlist: {
    label: 'Wishlist',
    className: 'bg-gray-500/10 text-gray-500 hover:bg-gray-500/20',
  },
  applied: {
    label: 'Applied',
    className: 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20',
  },
  interview: {
    label: 'Interview',
    className: 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20',
  },
  offer: {
    label: 'Offer',
    className: 'bg-green-500/10 text-green-500 hover:bg-green-500/20',
  },
  rejected: {
    label: 'Rejected',
    className: 'bg-red-500/10 text-red-500 hover:bg-red-500/20',
  },
};

export const StatusBadge = ({ status }) => {
  const config = statusConfig[status?.toLowerCase()] || statusConfig.wishlist;

  return (
    <Badge variant="secondary" className={cn(config.className)}>
      {config.label}
    </Badge>
  );
};
