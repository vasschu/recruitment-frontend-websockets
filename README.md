# **Frontend Developer Task: The Resilient WebSocket Client**

## **Overview**

Welcome\! This task is designed to simulate a real-world engineering challenge involving data streams, resilience, and frontend architecture. Your goal is to build a resilient frontend application that connects directly to an unreliable WebSocket provider and delivers a clean, stable, and deduplicated data experience to users.

## **The Challenge**

This project involves two components:

1. **The Upstream Provider (Provided)**: We provide a simple WebSocket server that runs on `ws://localhost:9001`. You will run this locally. It simulates a real-world data source, but with two key "features":  
   * **Unreliable Connections**: It will randomly drop connections every 50-70 seconds.  
   * **Duplicate Messages**: It will occasionally send the same message (same `id`) multiple times.  
2. **Your Frontend Application (To Be Built)**: This is the core of the task. You must build a frontend application (using React, Vue, vanilla JS, or your preferred framework) that connects directly to the provider and handles all resilience logic client-side.

## **Requirements**

### **Frontend Application (Core Task)**

Your frontend application **must**:

* Establish and **maintain multiple concurrent WebSocket connections** (e.g., 3-5) to the Upstream Provider at `ws://localhost:9001`. All connections should be managed from the same browser client.  
* Automatically detect and re-establish any connection that is dropped by the provider. The goal is to always maintain the target number of active connections.  
* Consume messages from **all** of its active connections to the provider.  
* Effectively **deduplicate** messages. Users must see each unique message (identified by its `id`) **exactly once**, regardless of how many times it was received across the multiple connections.  
* Display the incoming messages in a clear, readable UI.  
* Provide visual feedback showing:  
  * The current status of each connection (connected/disconnected/reconnecting)  
  * The total number of messages received (before deduplication)  
  * The number of unique messages displayed (after deduplication)  
  * Any other relevant metrics that demonstrate the resilience of your solution

## **How to Start**

1. You will find the upstream provider in this repository as `provider.ts`.  
2. Run `npm install` in this directory to install dependencies.  
3. To start the provider, you have two options:
   * **Development mode**: Run `npm start` to start the provider using ts-node (runs directly from TypeScript source).
   * **Production mode**: First run `npm run build` to compile TypeScript, then run `npm run serve` to start the provider from the compiled JavaScript.
4. You should see it log messages like "Starting upstream provider..." and "Broadcasting message...".  
5. Build your frontend application in a separate directory or workspace.

## **Deliverables**

Please provide a link to a Git repository containing:

1. All source code for your Frontend Application.  
2. A `README.md` file in your project root that includes:  
   * Clear instructions on how to install dependencies and run your application.  
   * A brief write-up explaining your design choices. Key areas to cover:  
     * How did you approach managing multiple WebSocket connections from the browser?  
     * What strategy did you use for message deduplication, and why?  
     * How did you handle connection resilience and automatic reconnection?  
     * What challenges did you face or what improvements would you make if this were a production system?  
     * Any considerations around performance, memory management, or browser limitations?

## **Evaluation Criteria**

We will be looking at:

* **Correctness & Resilience**: Does the solution work? Does it successfully handle dropped connections without losing data? Are messages correctly and efficiently deduplicated?  
* **Code Quality & Structure**: Is the code clean, well-structured, maintainable, and easy to understand? Does it follow frontend best practices?  
* **User Experience**: Is the UI intuitive and informative? Does it provide clear feedback about the connection status and data flow?  
* **Design Rationale**: Does your write-up clearly explain the "why" behind your technical decisions and show your understanding of the trade-offs and browser constraints?

Good luck\!
