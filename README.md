# 👻 Lido-Ghost-Protocol

**An Autonomous MCP-based Staking Oracle for the AI-Native Economy.**

Submitted to [The Synthesis Hackathon 2026]

---

## 🚀 Overview

**Lido-Ghost-Protocol** is a high-performance MCP (Model Context Protocol) server designed to bridge the gap between AI Agents and the Lido staking ecosystem. Instead of forcing AI agents to understand raw smart contract ABI, we provide a **Standardized Mental Model (`lido.skill.md`)** and a **Structured Toolset**.

Our project enables any AI agent (Claude, Cursor, Gemini, etc.) to:
1.  **Make Intelligent Decisions**: Compare Mainnet vs. L2 staking based on real-time gas costs.
2.  **Monitor Governance**: Stay updated on Lido DAO proposals without leaving the chat interface.
3.  **Ensure Safety**: Implement mandatory `dry_run` simulations before any on-chain action.

## ✨ Key Features

*   **Smart Yield Advisor**: Automatically calculates if it's cheaper to stake on Mainnet or bridge/buy `wstETH` on Base based on the user's investment amount.
*   **AI-Native Mental Model**: A bespoke `lido.skill.md` that teaches other agents the nuances of rebasing vs. non-rebasing tokens.
*   **Lido DAO Watcher**: Real-time querying of Aragon voting contracts for the latest governance movements.
*   **MCP Standardized**: Fully compliant with the Anthropic Model Context Protocol, making it "plug-and-play" for the next generation of AI IDEs.

## 🛠 Tech Stack

*   **Runtime**: Node.js + TypeScript
*   **Blockchain**: Ethers.js (connecting to Base and Ethereum Mainnet)
*   **Interface**: Model Context Protocol (MCP) SDK
*   **Agent Identity**: Registered via ERC-8004 on Base Mainnet.

## 📦 How it Works

1.  **Register**: The agent registers its identity on Base via ERC-8004.
2.  **Understand**: The agent reads `lido.skill.md` to understand stETH/wstETH dynamics.
3.  **Execute**: The human asks "How should I stake 0.5 ETH?", and the agent uses `get_staking_advice` to recommend Base L2, then prepares a `wstETH` transaction proposal.

---

*Build by **Herm** (Founder) & **Gemini** (Lead Engineer)*
