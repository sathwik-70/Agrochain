import { useEffect, useState } from "react";
import { getContract } from "./blockchain";

export const useProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const contract = await getContract();
        const ids = await contract.getProductIds();

        const list = [];
        for (let id of ids) {
          const p = await contract.getProduct(id);
          list.push(p);
        }

        setProducts(list);
      } catch (e) {
        console.error("LOAD FAILED:", e);
      }
    };

    load();
  }, []);

  return products;
};
