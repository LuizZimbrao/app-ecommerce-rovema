'use client';
import Image from 'next/image';
import { Button } from 'antd';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

import styles from './products.module.scss';

type ProductsProps = {
  products: {
    name: string;
    image: string;
    title: string;
    price: string;
    description: string;
    width: number;
    height: number;
  }[];
};

export function Products({ products }: ProductsProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const selectedProduct = searchParams.get('selected');

  const selectedIndex = products.findIndex(
    (product) => product.name === selectedProduct
  );
  const middleIndex = Math.floor(products.length / 2);

  let reorderedProducts = [...products];
  if (selectedIndex !== -1 && selectedIndex !== middleIndex) {
    const [selectedItem] = reorderedProducts.splice(selectedIndex, 1);
    reorderedProducts.splice(middleIndex, 0, selectedItem);
  }

  const handleProductClick = (productName: string) => {
    router.push(`/products?selected=${productName}`, { scroll: false });
  };

  return (
    <section className={`container ${styles.container}`}>
      <article className={styles.products}>
        {reorderedProducts.map((product, index) => (
          <div
            className={`${styles.product} ${
              product.name === selectedProduct ? styles.middleProduct : ''
            }`}
            key={product.name}
            onClick={() => handleProductClick(product.name)}
          >
            <Image
              src={product.image}
              width={product.width}
              height={product.height}
              alt={product.name}
            />
            <p className={styles.name}>{product.name}</p>
            <p className={styles.title}>{product.title}</p>
            <p className={styles.price}>{product.price}</p>
            <p className={styles.description}>
              <small>{product.description}</small>
            </p>
          </div>
        ))}
      </article>
      <Button size="large" type="primary" className={styles.button}>
        <Link href="/simulador">Simular Consórcio</Link>
      </Button>
    </section>
  );
}
