import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import ItemList from "../components/ItemList";

function ItemListContainer() {
  const [products, setProducts] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    async function getData() {
      try {
        const productsRef = collection(db, "products");

        let q = productsRef;

        
        if (categoryId) {
          q = query(productsRef, where("category", "==", categoryId));
        }

        const res = await getDocs(q);

        const data = res.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        console.log("PRODUCTOS DESDE FIREBASE:", data);

        setProducts(data);
      } catch (error) {
        console.error("Error obteniendo productos:", error);
      }
    }

    getData();
  }, [categoryId]);

  return (
    <div>
      <ItemList products={products} />
    </div>
  );
}

export default ItemListContainer;
