import apiClient from './apiClient';
// import { Product } from '../types';

export const productService = {
  // Hamma mahsulotlarni olish
  getAllProducts: async () => {
    const response = await apiClient.get('/product/getlist');
    return response.data; // DummyJSON mahsulotlarni .products ichida qaytaradi
  },

  // Yangi mahsulot qo'shish
  // Partial<Product>
  // createProduct: async (productData: any) => {
  //   const response = await apiClient.post('/products/add', productData);
  //   return response.data;
  // },

  // Mahsulotni o'chirish
  // deleteProduct: async (id: number) => {
  //   const response = await apiClient.delete(`/products/${id}`);
  //   return response.data;
  // },
};
