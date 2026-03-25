# Agrochain: Decentralized Agricultural Supply Chain

Agrochain is a decentralized application (DApp) built to enhance transparency and traceability in the agricultural supply chain. Leveraging Ethereum smart contracts, IPFS for decentralized storage, and a React frontend, it connects farmers and manufacturers directly, ensuring authenticity and eliminating middlemen.

## Features
- **Role-Based Access Control:** Secure authentication powered by Supabase with distinct roles (Farmer, Manufacturer, etc.).
- **Farmer Dashboard:** Farmers can easily mint new product records on the blockchain, attaching product images stored securely on IPFS.
- **Manufacturer Dashboard:** Manufacturers can view the marketplace of available agricultural products and purchase them directly through smart contract transactions.
- **Decentralized Storage:** High-availability image hosting using Pinata IPFS.
- **Blockchain Verification:** Immutable product history and ownership tracking via Ethereum smart contracts.

## Tech Stack
- **Frontend:** React, Vite
- **Web3 Integration:** Ethers.js
- **Smart Contract Engine:** Solidity (Ethereum-compatible networks)
- **Backend & Authentication:** Supabase
- **Decentralized Storage:** Pinata (IPFS)

## Setup and Installation

### Prerequisites
- Node.js (v16+)
- MetaMask browser extension
- Supabase account
- Pinata account

### 1. Clone the repository
```bash
git clone https://github.com/sathwik-70/Agrochain.git
cd Agrochain
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory and add the following keys:
```env
VITE_SUPABASE_URL="your-supabase-url"
VITE_SUPABASE_ANON_KEY="your-supabase-anon-key"
VITE_PINATA_API_KEY="your-pinata-api-key"
VITE_PINATA_SECRET_KEY="your-pinata-secret-key"
```

### 4. Run the development server
```bash
npm run dev
```

## Smart Contract Address
The AgroChain smart contract is currently deployed at:
`0xC72a6574589ad7792B76f085A423AE9e8a694f9e`
