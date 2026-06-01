import { useState, useEffect } from 'react';
import { Layout, Card, Button, Badge, message } from 'antd';
import { ShoppingCartOutlined, LoginOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { mockProducts } from '../../data/mockProduct';
// import { type Product } from '../../types/index';
import { productService } from '../../api/product.service.ts';

const { Header, Content, Footer } = Layout;

export default function Home() {
  // Vue'dagi ref kabi, savatchadagi mahsulotlarni saqlash uchun state
  const [cart, setCart] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [productList, setProductList] = useState<any>([]);

  // Eski alohida fetchProductList funksiyasini o'chirasiz va o'rniga buni yozasiz:
  useEffect(() => {
    const fetchProductList = async () => {
      setLoading(true);
      try {
        const data = await productService.getAllProducts();
        setProductList(data);
        // console.log(productList, loading);
      } catch (error: any) {
        message.error(error?.message || 'Xatolik yuz berdi');
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductList();
  }, []); // Bo'sh massiv o'z joyida qoladi

  // Zakaz berish (Savatchaga qo'shish) funksiyasi
  const handleAddToCart = (product: any) => {
    // Diqqat: React'da cart.push(product) qilinmaydi!
    // Yangi massiv yaratib, set funksiyasiga beriladi (Immutability)
    setCart([...cart, product]);
    message.success(`${product.name} savatchaga qo'shildi!`);
  };

  return (
    <Layout className="min-h-screen">
      {/* Antd Header + Tailwind Navigatsiya */}
      <Header className="flex justify-between items-center bg-white border-b px-8 sticky top-0 z-10">
        <div className="text-xl font-bold text-blue-600">E-commerce</div>

        <div className="flex items-center gap-6">
          <Link to="/login" className="text-gray-600 hover:text-blue-600 flex items-center gap-1">
            <LoginOutlined /> Login
          </Link>

          <Badge count={cart.length} showZero offset={[10, 0]}>
            <Button type="text" icon={<ShoppingCartOutlined className="text-xl" />} />
          </Badge>
        </div>
      </Header>

      {/* Kontent qismi */}
      <Content className="p-8 max-w-7xl mx-auto w-full">
        <div className="text-center my-8">
          <h1 className="text-3xl font-bold text-gray-800">Yangi Mahsulotlar</h1>
          <p className="text-gray-500 mt-2">
            Sifatli va hamyonbop mahsulotlarni siz uchun tanladik
          </p>
        </div>

        {/* {productList} */}
        {/* Mahsulotlar ro'yxati (Vue'dagi v-for o'rniga .map ishlatiladi) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {productList.map((product) => (
            <Card
              key={product._id} // Vue'dagi :key bilan bir xil vazifa
              hoverable
              cover={<img alt={product.name} src={product.img} className="h-64 object-cover" />}
              actions={[
                <Button
                  type="primary"
                  icon={<ShoppingCartOutlined />}
                  onClick={() => handleAddToCart(product)}
                >
                  Sotib olish
                </Button>,
              ]}
            >
              <Card.Meta
                title={<span className="text-lg font-semibold">{product.title}</span>}
                description={
                  <div>
                    <p className="text-xl font-bold text-blue-600">Price: ${product.price}</p>
                    <p className="text-xl font-bold text-red-600">Amount: {product.amount} dona</p>
                    <p className="text-gray-500 line-clamp-2 my-2">{product.description}</p>
                  </div>
                }
              />
            </Card>
          ))}
        </div>
      </Content>

      <Footer className="text-center text-gray-500">
        Mini-Do'kon ©2026. React + Ant Design + Tailwind CSS Pet Project
      </Footer>
    </Layout>
  );
}
