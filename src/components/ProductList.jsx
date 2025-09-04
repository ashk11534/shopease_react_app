import { useSelector } from "react-redux";
import styles from "../assets/css/ProductList.module.css";
import Product from "./Product";

function ProductList(){

    const {productsList} = useSelector(store => store.products)

    return (
        <div className={styles.productList}>
            {
                productsList.map(product => {
                    return <Product key={product.id} productName={product.productName} price={product.price} imageURL={product.imageURL}/>
                })
            }
        </div>
    );
}

export default ProductList;