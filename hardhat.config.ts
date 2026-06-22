import hardhatToolboxViemPlugin from "@nomicfoundation/hardhat-toolbox-viem";
import { configVariable, defineConfig } from "hardhat/config";

export default defineConfig({
  plugins: [hardhatToolboxViemPlugin],
  solidity: {
    profiles: {
      default: {
        version: "0.8.28",
      },
      production: {
        version: "0.8.28",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    },
  },
  chainDescriptors: {
    42220: {
      name: "Celo Mainnet",
      chainType: "l1",
      blockExplorers: {
        etherscan: {
          name: "CeloScan",
          url: "https://celoscan.io",
          apiUrl: "https://api.etherscan.io/v2/api",
        },
      },
    },
    11142220: {
      name: "Celo Sepolia",
      chainType: "l1",
      blockExplorers: {
        etherscan: {
          name: "CeloScan Sepolia",
          url: "https://sepolia.celoscan.io",
          apiUrl: "https://api.etherscan.io/v2/api",
        },
        blockscout: {
          name: "Celo Sepolia Blockscout",
          url: "https://celo-sepolia.blockscout.com",
          apiUrl: "https://celo-sepolia.blockscout.com/api",
        },
      },
    },
  },
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
    },
    celoSepolia: {
      type: "http",
      chainType: "l1",
      chainId: 11142220,
      url: "https://forno.celo-sepolia.celo-testnet.org",
      accounts: [configVariable("CELO_DEPLOYER_PRIVATE_KEY")],
    },
    celo: {
      type: "http",
      chainType: "l1",
      chainId: 42220,
      url: "https://forno.celo.org",
      accounts: [configVariable("CELO_DEPLOYER_PRIVATE_KEY")],
    },
  },
  verify: {
    etherscan: {
      apiKey: configVariable("CELOSCAN_API_KEY"),
    },
    sourcify: {
      enabled: false,
    },
  },
});
