import { WebSocketServer, WebSocket } from 'ws';
import { v4 as uuidv4 } from 'uuid';

const PORT = 9001;

// --- Configuration ---
const MESSAGE_INTERVAL_MS = 250; // How often to send a new message
const DUPLICATE_CHANCE = 0.1; // 10% chance to send a duplicate
const DROP_CLIENT_INTERVAL_MS = 60000; // How often to randomly drop a client
const DROP_CLIENT_JITTER_MS = 10000; // Randomness for the drop interval
const ENABLE_DROPS = process.env.ENABLE_DROPS === 'true'; // Enable/disable random client drops

// --- Types ---
interface Message {
    id: string;
    timestamp: number;
    payload: string;
}

// --- State ---
const server = new WebSocketServer({ port: PORT });
const clients = new Set<WebSocket>();
let messageHistory: Message[] = [];
let messageCounter = 0;

// --- Helper Functions ---

/** Generates a new random message */
const createMessage = (): Message => {
    messageCounter++;
    const message: Message = {
        id: uuidv4(),
        timestamp: Date.now(),
        payload: `Message payload #${messageCounter}`,
    };

    // Keep a short history for sending duplicates
    messageHistory.push(message);
    if (messageHistory.length > 10) {
        messageHistory.shift();
    }

    return message;
};

/** Broadcasts a message to all connected clients */
const broadcast = (message: Message) => {
    const messageString = JSON.stringify(message);

    console.log(`Broadcasting message ${message.id} to ${clients.size} clients...`);

    clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(messageString);

            // Randomly send a duplicate from history
            if (Math.random() < DUPLICATE_CHANCE && messageHistory.length > 1) {
                const oldMessage = messageHistory[Math.floor(Math.random() * (messageHistory.length - 1))];
                console.warn(`[DUPLICATE] Sending duplicate message ${oldMessage.id} to one client.`);
                client.send(JSON.stringify(oldMessage));
            }
        }
    });
};

/** Randomly drops one client connection */
const randomlyDropClient = () => {
    if (clients.size === 0) {
        return;
    }

    console.warn(`[UNRELIABLE] Preparing to drop a client...`);

    // Pick a random client
    const clientsArray = Array.from(clients);
    const clientToDrop = clientsArray[Math.floor(Math.random() * clientsArray.length)];

    if (clientToDrop && clientToDrop.readyState === WebSocket.OPEN) {
        console.warn(`[UNRELIABLE] Dropping client connection.`);
        clientToDrop.terminate(); // Forcefully close the connection
    }

    // Schedule the next drop
    scheduleNextClientDrop();
};

/** Schedules the next client drop with jitter */
const scheduleNextClientDrop = () => {
    const nextDropIn = DROP_CLIENT_INTERVAL_MS + (Math.random() * DROP_CLIENT_JITTER_MS) - (DROP_CLIENT_JITTER_MS / 2);
    setTimeout(randomlyDropClient, nextDropIn);
};

// --- Server Logic ---

server.on('connection', (ws) => {
    console.log(`Client connected. Total clients: ${clients.size + 1}`);
    clients.add(ws);

    ws.on('message', (message) => {
        // We don't expect messages from clients, but good to handle
        console.log(`Received message: ${message}`);
    });

    ws.on('close', () => {
        console.log(`Client disconnected. Total clients: ${clients.size - 1}`);
        clients.delete(ws);
    });

    ws.on('error', (error) => {
        console.error('WebSocket error:', error);
        clients.delete(ws);
    });
});

// --- Start Services ---

console.log(`Starting WebSocket provider on ws://localhost:${PORT}`);
console.log(`Mode: ${ENABLE_DROPS ? 'UNRELIABLE (with random drops)' : 'STABLE (no drops)'}`);
console.log(`Duplicate chance: ${DUPLICATE_CHANCE * 100}%`);

// Start broadcasting messages
setInterval(() => {
    const message = createMessage();
    broadcast(message);
}, MESSAGE_INTERVAL_MS);

// Start the random client-dropping service (only if enabled)
if (ENABLE_DROPS) {
    console.log(`Random client drops enabled (every ~${DROP_CLIENT_INTERVAL_MS / 1000}s)`);
    scheduleNextClientDrop();
} else {
    console.log('Random client drops disabled');
}