# Lido Protocol Skill File (v1.0.0)

> This document defines the mental model for an AI agent to interact with the Lido Liquid Staking protocol.

## 1. Context & Mental Model
Lido is a liquid staking solution for Ethereum. It allows users to stake ETH and receive stETH, which represents their staked ETH and rewards.

### Core Assets
*   **stETH (Staked ETH)**: A rebasing token. Its balance increases daily as staking rewards accumulate.
*   **wstETH (Wrapped Staked ETH)**: A non-rebasing version of stETH. The value of 1 wstETH increases relative to stETH over time. This is the preferred asset for DeFi integrations (Lending, AMMs) because of its fixed balance.

### Conversion Logic
*   Stake ETH -> Receive stETH (1:1 initially)
*   Wrap stETH -> Receive wstETH
*   Unstake stETH -> Withdraw ETH (requires a withdrawal queue process)

## 2. Decision Logic for Agents
When an agent is asked to "stake", it must follow this safety hierarchy:
1.  **Check Network**: Confirm the user is on Ethereum Mainnet or a supported L2 (Base, Optimism, Arbitrum).
2.  **Estimate Gas**: Staking can be expensive on Mainnet. Always warn the user if gas exceeds 5% of the deposit.
3.  **Choose Asset**: 
    *   If the user wants simple "buy and hold", use **stETH**.
    *   If the user intends to use the assets in other protocols (Aave, Uniswap), suggest **wstETH**.

## 3. Toolset Requirements
An agent interacting with Lido MUST have access to tools that can:
*   `submit(amount)`: Stake ETH and receive stETH.
*   `wrap(stETH_amount)`: Convert stETH to wstETH.
*   `getExchangeRate()`: Get the current stETH/wstETH ratio.
*   `getBalance(userAddress)`: Query both stETH and wstETH balances.

## 4. Safety Guardrails
*   **Dry Run**: Always perform a `dry_run` before executing any write transaction.
*   **Slippage**: For L2s (using AMMs for stETH), slippage must be less than 0.5%.
*   **Principal Protection**: If acting as an autonomous budget agent, NEVER allow the sum of stETH/wstETH to drop below the initial principal deposit unless explicitly authorized for "unstaking".
