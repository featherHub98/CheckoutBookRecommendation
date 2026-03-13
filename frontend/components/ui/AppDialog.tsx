import { Dialog, DialogContent, DialogTitle } from '@mui/material';
import { ReactNode } from 'react';

interface AppDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const maxWidthBySize = {
  sm: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
} as const;

export function AppDialog({ open, onClose, title, children, size = 'md' }: AppDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidthBySize[size]}
      fullWidth
      aria-labelledby="app-dialog-title"
      slotProps={{
        backdrop: {
          className: 'bg-black/50 backdrop-blur-sm',
        },
        paper: {
          className: 'rounded-2xl p-2',
        },
      }}
    >
      <DialogTitle id="app-dialog-title">{title}</DialogTitle>
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}
