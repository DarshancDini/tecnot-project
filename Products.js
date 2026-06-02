import { useEffect, useState } from 'react';

const API_URL = 'https://dummyjson.com/products';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        if (active) {
          const fruitData = [
            { name: 'Apple', image: 'https://cdn.pixabay.com/photo/2015/12/08/00/28/apple-1082220_640.jpg' },
            { name: 'Banana', image: 'https://cdn.pixabay.com/photo/2016/12/26/17/28/bananas-1932636_640.jpg' },
            { name: 'Mango', image: 'https://cdn.pixabay.com/photo/2018/06/06/16/25/mango-3460077_640.jpg' },
            { name: 'Orange', image: 'https://cdn.pixabay.com/photo/2016/02/17/23/03/orange-1206398_640.jpg' },
            { name: 'Grapes', image: 'https://cdn.pixabay.com/photo/2016/03/12/11/42/grapes-1251008_640.jpg' },
            { name: 'Strawberry', image: 'https://cdn.pixabay.com/photo/2019/01/27/12/56/strawberries-3958675_640.jpg' },
            { name: 'Pineapple', image: 'https://cdn.pixabay.com/photo/2016/11/29/09/34/pineapple-1867143_640.jpg' },
            { name: 'Watermelon', image: 'https://cdn.pixabay.com/photo/2017/09/01/00/41/watermelon-2702904_640.jpg' },
            { name: 'Papaya', image: 'https://cdn.pixabay.com/photo/2017/01/20/17/19/papaya-1995582_640.jpg' },
            { name: 'Kiwi', image: 'https://cdn.pixabay.com/photo/2017/05/11/08/46/kiwi-2302953_640.jpg' },
            { name: 'Cherry', image: 'https://cdn.pixabay.com/photo/2016/04/02/16/01/cherry-1303108_640.jpg' },
            { name: 'Pomegranate', image: 'https://cdn.pixabay.com/photo/2015/12/17/00/34/pomegranate-1097490_640.jpg' },
            { name: 'Guava', image: 'https://cdn.pixabay.com/photo/2017/01/20/15/06/guava-1993375_640.jpg' },
            { name: 'Lemon', image: 'https://cdn.pixabay.com/photo/2017/01/20/00/30/lemon-1993360_640.jpg' },
            { name: 'Dragonfruit', image: 'https://cdn.pixabay.com/photo/2021/01/02/09/25/dragon-fruit-5880188_640.jpg' },
            { name: 'Pear', image: 'https://cdn.pixabay.com/photo/2017/08/01/21/07/pear-2569491_640.jpg' },
            { name: 'Plum', image: 'https://cdn.pixabay.com/photo/2016/11/21/15/54/plum-1846105_640.jpg' },
            { name: 'Apricot', image: 'https://cdn.pixabay.com/photo/2017/08/01/20/56/apricot-2569469_640.jpg' },
            { name: 'Lychee', image: 'https://cdn.pixabay.com/photo/2018/02/10/18/10/lychee-3144729_640.jpg' },
            { name: 'Custard Apple', image: 'https://cdn.pixabay.com/photo/2018/06/12/10/07/fruit-3469541_640.jpg' }
          ];

          const transformed = (data.products || []).map((product, index) => {
            const fruit = fruitData[index % fruitData.length];
            return {
              ...product,
              title: fruit.name,
              thumbnail: fruit.image,
              category: 'Fruits',
              price: Math.round(product.price * 82),
            };
          });

          setProducts(transformed);
          setLoading(false);
        }
      } catch (err) {
        if (active) {
          setError('Failed to load products');
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      active = false;
    };
  }, []);

  return { products, loading, error };
}
