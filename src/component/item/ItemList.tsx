import React, {useState} from "react";
import { List, ListItem, ListItemText, Typography, Paper, Box, Button, Divider, ListItemButton, Stack, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import { Item } from '../../model/Item';
import translate from "../../i18n/translate";

type Props = {
  items: Item[];
  onItemClick: (item: Item) => void;
  onAdd: () => void;
};

export const ItemList: React.FC<Props> = ({ items, onItemClick, onAdd }) => (
    <Box sx={{ width: '100%', mt: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="h6">Items</Typography>
          <Button variant="contained" color="primary" onClick={onAdd}>{translate('add')}</Button>
        </Stack>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{translate('name')}</TableCell>
              <TableCell>{translate('description')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow hover key={item.id} onClick={() => onItemClick(item)} style={{ cursor: 'pointer' }}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.description}</TableCell>
              </TableRow>
            ))}
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={2} align="center">
                  <Typography color="textSecondary">{translate('noItems')}</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Box>
  );

export default ItemList;
