import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import { ethers } from "ethers";
// Lido Contracts on Base (Example: wstETH is available on Base)
// For Demo, we use Mainnet Addresses or Base Mainnet
const LIDO_MAINNET_ADDRESS = "0xae7ab96595de61191157116bd673013698edb418"; // stETH
const WSTETH_BASE_ADDRESS = "0xc1CBa3fC47a997579671aDaFa5e58E233fab4d5D"; // wstETH on Base
// Standard ERC20 ABI + Lido Specifics
const LIDO_ABI = [
    "function balanceOf(address) view returns (uint256)",
    "function submit(address) payable returns (uint256)",
    "function getExchangeRate() view returns (uint256)",
    "function decimals() view returns (uint8)"
];
const server = new Server({
    name: "lido-mcp-server",
    version: "1.0.0",
}, {
    capabilities: {
        tools: {},
    },
});
// RPC Provider (Using a public one for now)
const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "query_lido_stats",
                description: "Get current Lido staking stats (APR, Exchange Rate).",
                inputSchema: { type: "object", properties: {} },
            },
            {
                name: "check_lido_balance",
                description: "Check stETH/wstETH balance of an address.",
                inputSchema: {
                    type: "object",
                    properties: {
                        address: { type: "string", description: "The wallet address to check." },
                    },
                    required: ["address"],
                },
            },
            {
                name: "prepare_stake_tx",
                description: "Generate a transaction proposal for staking ETH via Lido.",
                inputSchema: {
                    type: "object",
                    properties: {
                        amountEth: { type: "string", description: "Amount of ETH to stake (e.g., '0.1')." },
                    },
                    required: ["amountEth"],
                },
            },
        ],
    };
});
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        if (name === "query_lido_stats") {
            // Logic for APR and Exchange Rate (Mocked for Demo or use real Oracle)
            return {
                content: [{ type: "text", text: "Lido APR: ~3.5%. Exchange Rate: 1 wstETH = 1.15 stETH." }],
            };
        }
        if (name === "check_lido_balance") {
            const address = args?.address;
            const contract = new ethers.Contract(WSTETH_BASE_ADDRESS, LIDO_ABI, provider);
            const balance = await contract.balanceOf(address);
            return {
                content: [{ type: "text", text: `Address ${address} has ${ethers.formatUnits(balance, 18)} wstETH on Base.` }],
            };
        }
        if (name === "prepare_stake_tx") {
            const amount = args?.amountEth;
            const wei = ethers.parseEther(amount);
            // For Lido Mainnet staking, transaction is simpler but here is the data structure
            return {
                content: [{
                        type: "text",
                        text: `Proposed Transaction: { to: "${LIDO_MAINNET_ADDRESS}", value: "${wei.toString()}", data: "0xa1903eab" } (submit call)`
                    }],
            };
        }
        throw new Error(`Unknown tool: ${name}`);
    }
    catch (error) {
        return {
            content: [{ type: "text", text: `Error: ${error.message}` }],
            isError: true,
        };
    }
});
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Lido MCP Server running on stdio");
}
main().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
});
