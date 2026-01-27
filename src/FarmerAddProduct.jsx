import { useState } from 'react';
import { uploadToIPFS } from './ipfs';
import { getContract } from './blockchain';




export default function FarmerAddProduct() {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [file, setFile] = useState(null);
  const [hash, setHash] = useState('');
  

  const addProduct = async () => {
    try {
      if (!file || !name || !quantity || !price) {
        alert("Fill all fields");
        return;
      }

      // 1️⃣ Upload image to IPFS
      const ipfsHash = await uploadToIPFS(file);
      setHash(ipfsHash);
      

      // 2️⃣ Connect to blockchain
      const contract = await getContract();
      if (!contract) return;
      // 3️⃣ Call smart contract
      const tx = await contract.addProduct(
        BigInt(Date.now()) + BigInt(Math.floor(Math.random() * 1000)), // product ID
        name,
        quantity,
        price,
        ipfsHash
      );

      await tx.wait();

      alert("✅ Product added to blockchain!");
    } catch (err) {
      console.error(err);
      alert("❌ Blockchain transaction failed");
    }
  };

  return (
    <div>
      <h3>Add Product</h3>

      <input placeholder="Product name" onChange={e => setName(e.target.value)} />
      <input placeholder="Quantity" onChange={e => setQuantity(e.target.value)} />
      <input placeholder="Price" onChange={e => setPrice(e.target.value)} />

      <input type="file" onChange={e => setFile(e.target.files[0])} />

      <button onClick={addProduct}>Add Product</button>

      {hash && (
        <p>
          IPFS Hash: {hash} <br />
          <a
            href={`https://gateway.pinata.cloud/ipfs/${hash}`}
            target="_blank"
          >
            View Image
          </a>
        </p>
        
      )}
    </div>
  );
  
}
