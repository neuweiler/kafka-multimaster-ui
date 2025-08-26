import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Dialog, DialogTitle, DialogContent, Stack, DialogActions } from '@mui/material';
import { Item } from '../../model/Item';
import translate from "../../i18n/translate";

type Props = {
  open: boolean;
  item: Item | null; // null means "add"
  onCancel: () => void;
  onSubmit: (item: Omit<Item, 'id'>) => void;
};

const ItemEditor: React.FC<Props> = ({ open, item, onCancel, onSubmit }) => {
  const [form, setForm] = useState({ name: '', description: '' });

  useEffect(() => {
    if (item) setForm({ name: item.name, description: item.description });
    else setForm({ name: '', description: '' });
  }, [item, open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const isValid = form.name.trim() !== '';

  return (
    <Dialog open={open} onClose={onCancel}>
      <DialogTitle>{item ? translate('edit') : translate('add')}</DialogTitle>
      <DialogContent sx={{ minWidth: 350 }}>
        <Stack spacing={2} mt={1}>
          <TextField
            label={translate('name')}
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            autoFocus
          />
          <TextField
            label={translate('description')}
            name="description"
            value={form.description}
            onChange={handleChange}
            multiline
            minRows={2}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>{translate('cancel')}</Button>
        <Button
          onClick={() => isValid && onSubmit(form)}
          variant="contained"
          disabled={!isValid}
        >
          {item ? translate('update') : translate('add')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ItemEditor;