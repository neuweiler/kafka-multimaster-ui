import http from "./service-base";
import { Item } from '../model/Item';

const ITEM_API = '/api/items';

export const createOrUpdateItem = async (item: Item): Promise<void> => {
    await http.post(ITEM_API, item);
};

export async function getItems(): Promise<Item[]> {
    const response = await http.get<Item[]>(ITEM_API);
    return response.data;
}
