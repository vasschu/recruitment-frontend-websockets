# **Frontend Developer Task: The Resilient WebSocket Client**

## **Overview**

Build a resilient frontend application that connects to an unreliable WebSocket provider and delivers a clean, stable, and deduplicated data stream to users.

## **The Challenge**

**The Provider (Provided)**: A WebSocket server at `ws://localhost:9001` that simulates a flaky real-world data source:
- **Unreliable**: Randomly drops connections every 50-70 seconds
- **Duplicates**: Occasionally sends the same message (same `id`) multiple times

**Your Task**: Build a frontend application (React, Vue, vanilla JS, etc.) that handles all resilience logic client-side.

## **Requirements**

Your application must:

* **Connect & Reconnect**: Maintain a WebSocket connection to `ws://localhost:9001` with automatic reconnection when dropped
* **Deduplicate**: Show each unique message (by `id`) exactly once, even if received multiple times
* **Display Messages**: Show incoming messages in a clear, readable list or best in chart
* **Show Status**: Display connection status (connected/disconnected/reconnecting) and metrics (total messages received vs unique messages shown)

## **Running the Provider**

The WebSocket provider is included in this repository. Follow these steps:

### **Prerequisites**
- Install [Node.js](https://nodejs.org/) (version 16 or higher)
- Verify installation by running: `node --version` in your terminal

### **Steps**

1. **Open a terminal** and navigate to this directory:
   ```bash
   cd /path/to/this/repository
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the provider**:
   ```bash
   npm start
   ```

4. **Verify it's running**: You should see output like:
   ```
   Starting upstream provider on ws://localhost:9001
   Broadcasting message...
   ```

5. **Build your frontend application** in a separate directory/workspace and connect it to `ws://localhost:9001`

**Note**: Keep the provider running in this terminal while you work on your frontend application.

## **Deliverables**

Submit a Git repository with:

1. **Source code** for your frontend application
2. **README.md** with:
   - Setup and run instructions
   - Brief explanation of your design choices:
     - WebSocket connection management approach
     - Deduplication strategy and why you chose it
     - How you handled reconnection logic
     - Trade-offs and potential improvements

## **Evaluation**

We'll assess:
- **Correctness**: Does it work? Are messages deduplicated? Does reconnection work seamlessly?
- **Code Quality**: Clean, structured, maintainable code following best practices
- **UX**: Intuitive UI with clear connection status feedback
- **Design Thinking**: Clear explanation of technical decisions and trade-offs

Good luck\!
