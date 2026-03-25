# Agrochain: Decentralized Agricultural Supply Chain

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![React](https://img.shields.io/badge/React-19.2.0-blue.svg)
![Ethers.js](https://img.shields.io/badge/Ethers.js-6.16.0-purple.svg)

Agrochain is a decentralized application (DApp) designed to enhance transparency, traceability, and efficiency in the agricultural supply chain. By leveraging Ethereum smart contracts, IPFS for decentralized storage, and a React frontend, Agrochain connects farmers directly with manufacturers. This ensures product authenticity, reduces dependence on middlemen, and maintains an immutable public ledger of agricultural goods.

## 📖 Table of Contents
- [Architecture](#-architecture)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Workflows & User Roles](#-workflows--user-roles)
- [Installation & Setup](#-installation--setup)
- [Smart Contract Integration](#-smart-contract-integration)

## 🏗 Architecture

The system follows a Web3 hybrid architecture where heavy assets are stored off-chain while critical transactional data and records of ownership are maintained on-chain.

```mermaid
graph TD
    A[React User Interface] -->|Authenticates| B(Supabase Auth)
    A -->|Uploads Image| C[Pinata IPFS]
    C -->|Returns IPFS Hash| A
    A -->|Signs Meta-Transaction| D[MetaMask Wallet]
    D -->|Calls Smart Contract| E{Ethereum Blockchain}
    E -->|Stores Product Metadata, Price, Hash & Owner| E
```

## ✨ Key Features

- **Role-Based Access Control:** Secure user authentication managed via Supabase, enabling distinct experiences for different supply chain users (Farmers, Manufacturers, Distributors, Retailers).
- **Decentralized Asset Storage:** Product images are seamlessly uploaded to Pinata (IPFS), providing high availability and tampering resistance.
- **Farmer Portal:** Farmers can directly list their harvest on the marketplace (minting it on the blockchain).
- **Manufacturer Portal:** Manufacturers have access to a decentralized marketplace to view crop listings and finalize purchases via smart contract transactions.
- **Immutable Provenance:** Every product holds a verifiable history on the Ethereum blockchain, showcasing its origin (Farmer Address) and current owner.

## 💻 Technology Stack

* **Frontend Framework:** [React (Vite Build System)](https://vitejs.dev/)
* **Blockchain Interaction:** [Ethers.js (v6)](https://docs.ethers.org/)
* **Backend Database & Auth:** [Supabase](https://supabase.com/)
* **Decentralized File Storage:** [Pinata (IPFS)](https://www.pinata.cloud/)
* **Web3 Wallet Provider:** MetaMask

## 📂 Project Structure

```text
src/
├── App.jsx                     # Main routing and auth-state listener
├── Dashboard.jsx               # Role-based dashboard router (Farmer vs Manufacturer)
├── Login.jsx & Register.jsx    # Supabase authentication screens
├── FarmerAddProduct.jsx        # Farmer interface to upload IPFS images and mint products
├── ManufacturerDashboard.jsx   # Manufacturer interface to view and purchase products
├── useProducts.js              # Custom React hook to fetch on-chain product data
├── blockchain.js               # Web3 / Ethers.js provider and contract instantiator
├── contract.js                 # Smart Contract ABI and Deployed Network Address
├── ipfs.js                     # Pinata IPFS file upload logic
└── supabase.js                 # Supabase client configuration
```

## 🔄 Workflows & User Roles

### 1. The Farmer Workflow
When a user registers as a **Farmer**, they gain access to the "Add Product" module. 
- **Image Upload:** The farmer uploads a crop image, which uses `FormData` to push the file to Pinata IPFS. 
- **Blockchain Minting:** Upon successful upload, the Pinata API returns a unique IPFS Hash (`Qm...`). The DApp then triggers a MetaMask prompt to call the `addProduct` function on the smart contract, saving the `name`, `quantity`, `price`, and `ipfsHash`.

### 2. The Manufacturer Workflow
When logged in as a **Manufacturer**, the user accesses the marketplace dashboard.
- **Data Fetching:** The `useProducts` hook loops through `getProductIds` and fetches every product's individual data tuple from the blockchain.
- **Purchasing:** A manufacturer can trigger a `manufacturerPurchase` transaction for any available product. Ownership changes state on-chain, preventing double-spending.

## 🚀 Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.x or newer)
- [Git](https://git-scm.com/)
- [MetaMask](https://metamask.io/) Extension Installed
- Supabase Project (Database & Auth setup)
- Pinata API Keys

### Step 1: Clone the Repository
```bash
git clone https://github.com/sathwik-70/Agrochain.git
cd Agrochain
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the root project directory and populate it with your specific API keys:
```env
# Supabase Configuration
VITE_SUPABASE_URL="your-supabase-project-url"
VITE_SUPABASE_ANON_KEY="your-supabase-anon-key"

# Pinata IPFS Configuration
VITE_PINATA_API_KEY="your-pinata-api-key"
VITE_PINATA_SECRET_KEY="your-pinata-secret-key"
```

### Step 4: Run the Development Server
```bash
npm run dev
```
Visit `http://localhost:5173` to view the application in your browser.

## 🔗 Smart Contract Integration

The DApp points to a deployed smart contract currently sitting at:
**Address:** `0xC72a6574589ad7792B76f085A423AE9e8a694f9e`

### Contract Interface (ABI Summary)
- `addProduct(uint256 _id, string _name, uint256 _quantity, uint256 _price, string _ipfsHash)`
- `manufacturerPurchase(uint256 _id)`
- `getProduct(uint256 _id)` (Returns Product struct with status flag)
- `getProductIds()`
