//src\components\productCard\product.jsx
// כרטיס מוצר כללי: מציג תמונה ראשונה (או תמונת ברירת מחדל),
// שם, מחיר פתיחה, תאריך ושעת התחלת מכירה, ותיאור (אם showDescription=true).
// עטוף בקישור לעמוד פרטי המוצר לפי product_id.

import { Link } from "react-router-dom";
import styles from "./productCard.module.css";

export default function Product({ product, showDescription = true }) {
  const firstImage = product.images?.[0]
    ? `http://localhost:5000${product.images[0]}`
    : "/placeholder.jpg";

  // חילוץ תאריך ושעה מתוך start_date המאוחד
  const date = new Date(product.start_date);

  const dateOnly = date.toLocaleDateString("he-IL");
  const timeOnly = date.toLocaleTimeString("he-IL", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // מחיר בפורמט ישראלי (4500 → 4,500)
  const priceNum = Number(product.price);
  const priceText = Number.isFinite(priceNum)
    ? priceNum.toLocaleString("he-IL")
    : product.price;

  return (
    <Link to={`/product/${product.product_id}`} className={styles.link}>
      <article className={styles.productCard}>
        <div className={styles.imageWrapper}>
          <img
            src={firstImage}
            alt={product.product_name}
            className={styles.productImage}
          />
        </div>

        <div className={styles.body}>
          <h3 className={styles.title}>{product.product_name}</h3>

          <div className={styles.priceRow}>
            <span className={styles.priceLabel}>מחיר פתיחה</span>
            <span className={styles.price}>₪{priceText}</span>
          </div>

          <div className={styles.meta}>
            <span>ניתן להירשם עד</span>
            <span className={styles.metaDate}>
              {dateOnly} · {timeOnly}
            </span>
          </div>

          {showDescription && (
            <p className={styles.description}>{product.description}</p>
          )}
        </div>
      </article>
    </Link>
  );
}
