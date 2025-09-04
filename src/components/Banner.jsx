import styles from "../assets/css/Banner.module.css";

function Banner(){
    return (
        <div className={styles.banner}>
            <h2 className="">Discover the Latest Deals</h2>
            <p className="mt-2 mb-3">Shop trending gadgets, fashion & more</p>
            <button className={styles.shopNowBtn}>Shop Now</button>
        </div>
    );
}

export default Banner;