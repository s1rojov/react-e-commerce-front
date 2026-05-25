import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      console.log("Login ma'lumotlari:", values);
      message.success('Tizimga muvaffaqiyatli kirdingiz!');
      localStorage.setItem('token', 'mock-jwt-token');
      navigate('/admin');
    } catch (error) {
      message.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 px-4">
      <Card
        className="w-full max-w-md shadow-lg border-0 rounded-2xl"
        title={
          <div className="text-center py-2">
            <h2 className="text-2xl font-bold text-gray-800">Tizimga Kirish</h2>
            <p className="text-gray-400 text-sm font-normal mt-1">Ma'lumotlaringizni kiriting</p>
          </div>
        }
      >
        <Form name="login_form" layout="vertical" onFinish={onFinish} requiredMark={false}>
          <Form.Item
            name="username"
            label="Foydalanuvchi nomi (Username)"
            rules={[{ required: true, message: 'Iltimos, username kiriting!' }]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="Username"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Parol"
            rules={[{ required: true, message: 'Iltimos, parolingizni kiriting!' }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="••••••"
              size="large"
            />
          </Form.Item>

          <Form.Item className="mt-6 mb-2">
            <Button
              type="primary"
              htmlType="submit"
              className="w-full font-semibold"
              size="large"
              loading={loading}
            >
              Kirish
            </Button>
          </Form.Item>

          <div className="text-center mt-4 text-sm text-gray-500">
            Hisobingiz yo'qmi?{' '}
            <Link to="/register" className="text-blue-600 font-semibold hover:underline">
              Ro'yxatdan o'ting
            </Link>
          </div>
        </Form>
      </Card>
    </div>
  );
}
