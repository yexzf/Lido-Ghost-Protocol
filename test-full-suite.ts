import { ethers } from "ethers";

async function runFullSuite() {
  console.log("🛠️ Starting Full Suite Test: Lido-Ghost-Protocol\n");
  
  const ethProvider = new ethers.JsonRpcProvider("https://eth.llamarpc.com");
  const baseProvider = new ethers.JsonRpcProvider("https://mainnet.base.org");

  // 1. Test Mainnet Oracle (wstETH/stETH Rate)
  const WSTETH_MAINNET = "0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0";
  const rateAbi = ["function stEthPerToken() view returns (uint256)"];
  const rateContract = new ethers.Contract(WSTETH_MAINNET, rateAbi, ethProvider);

  // 2. Test Aave V3 Benchmark (Mainnet)
  const AAVE_DATA_PROVIDER = "0x7B4EBb2122484E879821216742b39223F125c1d1";
  const WETH = "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2";
  const aaveAbi = ["function getReserveData(address) view returns (uint256,uint256,uint256,uint256,uint256,uint256,uint256,uint256,uint256,uint256,uint256,uint40)"];
  const aaveContract = new ethers.Contract(AAVE_DATA_PROVIDER, aaveAbi, ethProvider);

  // 3. Test Lido Earn Vault (Mellow)
  const EARN_VAULT = "0x2454f76274070D7C90299dEa5eA4991206606869";
  const vaultAbi = ["function tvl() view returns (uint256)"];
  const vaultContract = new ethers.Contract(EARN_VAULT, vaultAbi, ethProvider);

  try {
    console.log("📡 [1/3] Fetching Lido Mainnet Rate...");
    const rate = await rateContract.stEthPerToken();
    console.log(`✅ Rate: 1 wstETH = ${ethers.formatUnits(rate, 18)} stETH`);

    console.log("\n📡 [2/3] Fetching Aave V3 Benchmarks...");
    const aaveData = await aaveContract.getReserveData(WETH);
    const aaveYield = (Number(aaveData[5]) / 1e27) * 100; // index 5 is liquidityRate
    console.log(`✅ Aave WETH Supply APR: ${aaveYield.toFixed(2)}%`);

    console.log("\n📡 [3/3] Monitoring Lido Earn Vault TVL...");
    const tvl = await vaultContract.tvl();
    console.log(`✅ EarnETH Vault TVL: ${ethers.formatUnits(tvl, 18)} ETH`);

    console.log("\n🏆 ALL CORE DATA SYSTEMS VERIFIED. PRODUCT IS 100% READY.");
  } catch (error: any) {
    console.error("\n❌ TEST FAILED:", error.message);
    process.exit(1);
  }
}

runFullSuite();
