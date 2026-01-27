import { useProducts } from "./useProducts";
import { getContract } from "./blockchain";

const ManufacturerDashboard = () => {
  const products = useProducts();

  const handlePurchase = async (id) => {
    try {
      const contract = await getContract();
      const tx = await contract.manufacturerPurchase(id);
      await tx.wait();
      alert("Product purchased successfully");
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Purchase failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Manufacturer Dashboard</h2>

      <button onClick={() => window.location.href = "/login"}>
        Logout
      </button>

      <h3>Available Products</h3>

      {products.length === 0 && <p>No products available</p>}

      {products.map((p, i) => {
        if (!p) return null;

        const id = Number(p[0]);
        const name = p[1];
        const quantity = Number(p[2]);
        const price = Number(p[3]);
        const ipfsHash = p[4];
        const farmer = p[5];
        const owner = p[6];
        const status = Number(p[7]);

        return (
          <div
            key={i}
            style={{
              border: "1px solid #444",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <h4>{name}</h4>

            <p><b>Quantity:</b> {quantity}</p>
            <p><b>Price:</b> {price}</p>

            <p><b>Farmer Address:</b> {farmer}</p>
            <p><b>Current Owner:</b> {owner}</p>

            <p>
              <b>Status:</b>{" "}
              {status === 0 ? "Available" : "Purchased"}
            </p>

            <img
              src={`https://ipfs.io/ipfs/${ipfsHash}`}
              alt="product"
              width="150"
              style={{ display: "block", marginBottom: "10px" }}
            />

            {status === 0 && (
              <button onClick={() => handlePurchase(id)}>
                Purchase
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ManufacturerDashboard;
