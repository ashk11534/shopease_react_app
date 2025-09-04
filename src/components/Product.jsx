import styles from "../assets/css/Product.module.css";
import { IoCartOutline } from "react-icons/io5";

function Product({productName, price, imageURL}){
    return (
        <div className={styles.product}>
            <div className={styles.productImageContainer}>
                <img className={styles.productImage} src={imageURL}/>
            </div>
            <div className={styles.productBody}>
                <p className={styles.productName}>{productName}</p>
                <p className={`${styles.productPrice} mt-2 mb-3`}>${price}</p>
                <button className={styles.addToCartBtn}><IoCartOutline size={18}/> Add to Cart</button>
            </div>
        </div>
    );
}

export default Product;