import { useState } from "react";
import {
  Table,
  Button,
  Space,
  Popconfirm,
  Modal,
  Form,
  Input,
  InputNumber,
  message,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { mockProducts } from "../../data/mockProduct";
import { type Product } from "../../types";

export default function Products() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    const newProduct: Product = {
      id: Date.now(),
      ...values,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    };
    setProducts([newProduct, ...products]);
    setIsModalOpen(false);
    form.resetFields();
    message.success("Mahsulot qo'shildi!");
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
    message.error("Mahsulot o'chirildi");
  };

  const columns = [
    {
      title: "Rasm",
      dataIndex: "image",
      key: "image",
      render: (text: string) => (
        <img
          src={text}
          alt="product"
          className="w-12 h-12 object-cover rounded"
        />
      ),
    },
    { title: "Nomi", dataIndex: "name", key: "name" },
    { title: "Kategoriya", dataIndex: "category", key: "category" },
    {
      title: "Narxi",
      dataIndex: "price",
      key: "price",
      render: (price: number) => <strong>${price}</strong>,
    },
    {
      title: "Amallar",
      key: "action",
      render: (_: any, record: Product) => (
        <Space size="middle">
          <Button
            icon={<EditOutlined />}
            type="text"
            className="text-blue-500"
          />
          <Popconfirm
            title="O'chirishni tasdiqlaysizmi?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button icon={<DeleteOutlined />} type="text" danger />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Mahsulotlar Boshqaruvi</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Yangi mahsulot
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={products}
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title="Yangi mahsulot"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="name" label="Nomi" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="category"
            label="Kategoriya"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="price"
            label="Narxi ($)"
            rules={[{ required: true }]}
          >
            <InputNumber className="w-full" />
          </Form.Item>
          <Form.Item className="mb-0 flex justify-end">
            <Space>
              <Button onClick={() => setIsModalOpen(false)}>
                Bekor qilish
              </Button>
              <Button type="primary" htmlType="submit">
                Saqlash
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
