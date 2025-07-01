import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Button,
  Box
} from '@mui/material';
import { X } from 'lucide-react';

// A reusable dialog component for forms
const FormDialog = ({ open, handleClose, title, children, handleSubmit }) => (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>
            {title}
            <IconButton aria-label="close" onClick={handleClose} sx={{ position: 'absolute', right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}>
                <X />
            </IconButton>
        </DialogTitle>
        <DialogContent>
            <Box component="form" id="dialog-form" onSubmit={handleSubmit}>
                {children}
            </Box>
        </DialogContent>
        <DialogActions sx={{ p: '16px 24px' }}>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" form="dialog-form" variant="contained">Save</Button>
        </DialogActions>
    </Dialog>
);

export default FormDialog;
