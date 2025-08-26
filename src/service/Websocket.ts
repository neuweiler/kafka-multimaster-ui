import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { Item } from '../model/Item';
import {env} from "../component/common/Env";

let client: Client;

export const connectWebSocket = (onMessage: (item: Item) => void) => {
    client = new Client({
        webSocketFactory: () => new SockJS(env.REACT_APP_API_URL + '/ws'),
        reconnectDelay: 5000,
        onConnect: () => {
            console.log('WebSocket connected');
            client.subscribe('/topic/items', (message) => {
                const item: Item = JSON.parse(message.body);
                onMessage(item);
            });
        },
        onStompError: (frame) => {
            console.error('STOMP error:', frame);
        }
    });
    client.activate();
};

export const disconnectWebSocket = () => {
    if (client && client.connected) {
        client.deactivate();
    }
};
