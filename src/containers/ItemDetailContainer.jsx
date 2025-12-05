import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import ItemDetail from "../components/ItemDetail";

function ItemDetailContainer() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const docRef = doc(db, "products", id);
        const res = await getDoc(docRef);

        if (res.exists()) {
          setProduct({ id: res.id, ...res.data() });
        }
      } catch (error) {
        console.log("Error fetching item:", error);
      }
    };

    fetchItem();
  }, [id]);

  return (
    <div style={{ padding: "20px" }}>
      {product && <ItemDetail product={product} />}
    </div>
  );
}

export default ItemDetailContainer;
