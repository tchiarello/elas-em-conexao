import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import { ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export default function Modal({ open, onClose, title, children }: ModalProps) {
  return (
    <Dialog open={open} onClose={onClose} classes={{ paper: 'w-full h-full' }}>
      <DialogTitle
        classes={{ root: 'text-2xl font-bold text-blue-900 p-4 border-b' }}>
        {title}
      </DialogTitle>
      {children}
    </Dialog>
  );
}
