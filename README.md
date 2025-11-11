# **Senior Full Stack Developer Task: The Resilient WebSocket Broker**

## **Overview**

Welcome\! This task is designed to simulate a real-world engineering challenge involving data streams, resilience, and system design. Your goal is to build a resilient "Broker" server that consumes data from a single, unreliable upstream WebSocket provider and serves a clean, reliable, and deduplicated data stream to its own clients.

## **The Challenge**

This project involves three components:

1. **The Upstream Provider (Provided)**: We provide a simple WebSocket server that runs on `ws://localhost:9001`. You will run this locally. It simulates a real-world data source, but with two key "features":  
   * **Unreliable Connections**: It will randomly drop one of its active connections every 20-40 seconds.  
   * **Duplicate Messages**: It will occasionally send the same message (same `id`) multiple times across its connections.  
2. **Your Broker Server (To Be Built)**: This is the core of the task. You must build a Node.js (TypeScript or JavaScript) application that:  
   * Connects to the Upstream Provider.  
   * Serves its own, reliable WebSocket stream to clients.  
3. **Your Client (To Be Built)**: A minimal frontend application (plain HTML/JS, React, Vue, etc.) that connects to *your* Broker and displays the data it receives. This is to demonstrate that your broker is working correctly.

## **Requirements**

### **1\. Broker Server (Core Task)**

Your broker server, written in Node.js (TypeScript is preferred), **must**:

* On startup, establish and **maintain a pool of multiple** (e.g., 3-5) concurrent connections to the single Upstream Provider at `ws://localhost:9001`.  
* Monitor its connection pool and automatically re-establish any connection that is dropped by the provider. The goal is to always maintain the target number of connections.  
* Consume messages from **all** of its active connections to the upstream provider.  
* Effectively **deduplicate** messages. Clients connected to *your* broker must receive each unique message (identified by its `id`) **exactly once**, regardless of how many times it was received from the upstream provider's connections.  
* Expose its **own single, reliable WebSocket endpoint** at `ws://localhost:8080`.  
* Forward the clean, deduplicated stream of messages to all clients connected to its `ws://localhost:8080` endpoint.

### **2\. Client Application**

You must provide a minimal frontend application that:

* Connects to your Broker's `ws://localhost:8080` endpoint.  
* Displays the incoming messages in a clear, readable list.  
* This client should clearly demonstrate that the data stream is stable (continues during upstream disconnects) and free of duplicates.

## **How to Start**

1. You will find the upstream provider in the `/upstream-provider` directory.  
2. Run `npm install` inside that directory to install dependencies.  
3. To start the provider, you have two options:
   * **Development mode**: Run `npm start` to start the provider using ts-node (runs directly from TypeScript source).
   * **Production mode**: First run `npm run build` to compile TypeScript, then run `npm run serve` to start the provider from the compiled JavaScript.
4. You should see it log messages like "Starting upstream provider..." and "Broadcasting message...".  
5. Build your Broker and Client applications in a separate directory.

## **Deliverables**

Please provide a link to a Git repository containing:

1. All source code for your Broker Server.  
2. All source code for your Client Application.  
3. A `README.md` file in your project root that includes:  
   * Clear instructions on how to install dependencies and run your Broker and Client.  
   * A brief write-up explaining your design choices. Key areas to cover:  
     * How did you approach managing the pool of connections?  
     * What strategy did you use for message deduplication, and why?  
     * What challenges did you face or what improvements would you make if this were a production system?

## **Evaluation Criteria**

We will be looking at:

* **Correctness & Resilience**: Does the solution work? Does it successfully handle dropped connections without losing data? Are messages correctly and efficiently deduplicated?  
* **Code Quality & Structure**: Is the code clean, well-structured, maintainable, and easy to understand?  
* **Design Rationale**: Does your write-up clearly explain the "why" behind your technical decisions and show your understanding of the trade-offs?

Good luck\!
