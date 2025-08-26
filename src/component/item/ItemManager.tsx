import React, { useState, useEffect } from 'react';
import { TextField, Button, Box } from '@mui/material';
import ItemEditor from "./ItemEditor";
import ItemList from "./ItemList";
import {Item} from "../../model/Item";
import {Container, Paper} from "@mui/material";
import { getItems, createOrUpdateItem } from "../../service/ItemService";
import { connectWebSocket, disconnectWebSocket } from '../../service/Websocket';

const ItemManager: React.FC = () => {
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);
    const [editorOpen, setEditorOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<Item | null>(null); // null = add

 const upsertItem = (item: Item, items: Item[]) : Item[] => {
  const index = items.findIndex(i => i.id === item.id);

  if (index === -1) { // New item, append
    return [...items, item];
  } else { // Replace existing item
    const updated = [...items];
    updated[index] = item;
    return updated;
  }
 };

 // Open modal for editing
  const handleItemClick = (item: Item) => {
    setEditingItem(item);
    setEditorOpen(true);
  };

  // Open modal for adding
  const handleAdd = () => {
    setEditingItem(null);
    setEditorOpen(true);
  };

  const handleCancel = () => {
    setEditorOpen(false);
  };

  const handleSubmit = (form: Omit<Item, 'id'>) => {
    if (editingItem) { // Edit
      createOrUpdateItem({ ...editingItem, ...form });
    } else { // Add
      createOrUpdateItem({ id: Date.now() + "" , ...form });
    }
    setEditorOpen(false);
  };

  useEffect(() => {
    getItems().then(data => {
      setItems(data);
      setLoading(false);
    }).catch(err => {
      // Handle error here if you want
      setLoading(false);
    });
  }, []);

      useEffect(() => {
          connectWebSocket((item: Item) => {
              setItems((prev) => upsertItem(item, prev));
          });

          return () => {
              disconnectWebSocket();
          };
      }, []);

 if (loading) return <div>Loading...</div>;

  return (
    <Container sx={{ py: 4 }}>
       <Box>
         <ItemList items={items} onItemClick={handleItemClick} onAdd={handleAdd} />
         <ItemEditor
           open={editorOpen}
           item={editingItem}
           onCancel={handleCancel}
           onSubmit={handleSubmit}
         />
       </Box>
     </Container>
  );
};

export default ItemManager;
