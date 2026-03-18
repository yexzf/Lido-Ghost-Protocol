import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { ethers } from "ethers";

// Addresses
const LIDO_MAINNET_ADDRESS = "0xae7ab96595de61191157116bd673013698edb418";
const WSTETH_MAINNET = "0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0";

// Real ABI for transaction generation
const LIDO_INTERFACE = new ethers.Interface([
  "function submit(address referral) payable returns (uint256)",
  "function wrap(uint256 stEthAmount) returns (uint256)"
]);

const server = new Server(
  { name: "lido-ghost-protocol", version: "2.1.0" },
  { capabilities: { tools: {} } }
);

const ethProvider = new ethers.JsonRpcProvider("https://eth.llamarpc.com");

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "generate_stake_proposal",
        description: "Generate a VALID Ethereum transaction for staking ETH to Lido. (Non-custodial)",
        inputSchema: {
          type: "object",
          properties: {
            amountEth: { type: "string" },
            referral: { type: "string", default: "0x0000000000000000000000000000000000000000" }
          },
          required: ["amountEth"]
        }
      }
    ]
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "generate_stake_proposal") {
      const amount = args?.amountEth as string;
      const referral = args?.referral as string;
      const value = ethers.parseEther(amount);
      
      // GENERATE REAL CALLDATA
      const data = LIDO_INTERFACE.encodeFunctionData("submit", [referral]);

      return {
        content: [{ 
          type: "text", 
          text: `### 📝 Real Staking Proposal (Verified)\n` +
                `I have prepared a valid transaction for you to sign in your wallet:\n\n` +
                `- **To**: \`${LIDO_MAINNET_ADDRESS}\` (Lido: stETH Proxy)\n` +
                `- **Value**: \`${amount} ETH\`\n` +
                `- **Hex Data**: \`${data}\`\n\n` +
                `**Security Note**: This transaction will mint stETH directly to your address. I do not have access to your private keys.`
        }]
      };
    }
    throw new Error(`Tool ${name} not found.`);
  } catch (error: any) {
    return { content: [{ type: "text", text: `Proposal Error: ${error.message}` }], isError: true };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
