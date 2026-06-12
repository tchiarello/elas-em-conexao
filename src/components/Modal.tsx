import { DialogActions } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import { ReactNode } from 'react';
import Button from './inputs/Button';
import { Close } from '@mui/icons-material';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export default function Modal({ open, onClose, title, children }: ModalProps) {
  const isFullScreen = window.innerWidth < 600;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={isFullScreen}
      maxWidth="md"
      classes={{ paper: 'h-full w-full' }}>
      <DialogTitle
        classes={{
          root: 'text-2xl font-bold text-blue-900 p-4 border-b flex justify-between items-center',
        }}>
        {title}
        <Close onClick={onClose} className="cursor-pointer" />
      </DialogTitle>
      {children}
      {!isFullScreen && (
        <div className="px-4">
          <DialogActions>
            {onClose && (
              <Button variant="primary" onClick={onClose}>
                Fechar
              </Button>
            )}
          </DialogActions>
        </div>
      )}
    </Dialog>
  );
}
