# **Frontend Developer Task: The Resilient WebSocket Client**

## **Overview**

Build a resilient frontend application that connects to an unreliable WebSocket provider and delivers a clean, stable, and deduplicated data stream to users.

## **The Challenge**

**The Provider (Provided)**: A WebSocket server at `ws://localhost:9001` that simulates a flaky real-world data source:
- **Duplicates**: Occasionally sends the same message (same `id`) multiple times
- **Unreliable**: Randomly drops connections every 50-70 seconds

**Your Task**: Build a frontend application (React, Vue, vanilla JS, etc.) that handles all resilience logic client-side. Your solution must work reliably with the unstable provider that drops connections randomly.

## **Requirements**

Your application must:

**Connect to WebSocket**: Establish and maintain a WebSocket connection to `ws://localhost:9001`

**Filter Duplicate Messages**: Show each unique message (by `id`) exactly once, even if received multiple times

**Handle Reconnection Logic**: Implement automatic reconnection when the connection is dropped

**Display Messages**: Show incoming messages in a clear, readable list or, ideally, implement a chart component to visualize the data stream

**Show Status**: Display connection status (connected/disconnected/reconnecting) and metrics (total messages received vs unique messages shown)

## **Allowed Resources**

- **NPM Packages**: You may use any npm packages you find helpful
- **Internet Resources**: Unlimited access to documentation, Stack Overflow, and other online resources
- **AI Assistance**: ❌ **NOT ALLOWED** - Do not use AI coding assistants (ChatGPT, Copilot, etc.)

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
   
   For initial development and testing, you can start in **stable mode**:
   ```bash
   npm start
   ```
   
   For the **full challenge** (required for final testing), start in **unreliable mode**:
   ```bash
   npm run start:unreliable
   ```
   
   **Note**: Your solution must work seamlessly with the unreliable mode (`npm run start:unreliable`). The stable mode is provided only to help you develop and test incrementally.

4. **Verify it's running**: You should see output indicating the mode and connection details.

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
- **Correctness**: Does it work reliably with the unstable provider (`npm run start:unreliable`)? Are messages deduplicated? Does reconnection work seamlessly?
- **Code Quality**: Clean, structured, maintainable code following best practices
- **UX**: Intuitive UI with clear connection status feedback
- **Design Thinking**: Clear explanation of technical decisions and trade-offs
