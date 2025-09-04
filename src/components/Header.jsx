import { Link } from "react-router-dom";
import styles from "../assets/css/Header.module.css";
import { IoCartOutline } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { productsSliceActions } from "../store";

function Header(){
    const dispatch = useDispatch();

    function handleChange(e){
        const inputValue = e.target.value;
        dispatch(productsSliceActions.searchProducts(inputValue));
    }

    return (
        <header className={styles.header}>
            <Link to="/" className={styles.logo}><h4 className="fw-bold">ShopEase</h4></Link>
            <input type="text" placeholder="Search products..." className={styles.searchInput} onInput={handleChange}/>
            <Link to="/cart" className={styles.cartBtn}><IoCartOutline size={20}/> Cart (0)</Link>
        </header>
    );
}

export default Header;