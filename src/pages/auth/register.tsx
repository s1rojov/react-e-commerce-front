import { Form, Input, Button, Card, Select, message } from 'antd';
import { UserOutlined, LockOutlined, GlobalOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';

const { Option } = Select;

export default function Register() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Region uchun mock ma'lumotlar
  const regions = ['Toshkent', 'Jizzax', 'Samarkand', 'Buxoro', 'Andijon', "Farg'ona", 'Namangan'];

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      // Backend (NestJS DTO) kutayotgan toza obyekt tuzilmasi
      const registerDTO = {
        username: values.username,
        password: values.password,
        region: values.region,
        district: values.district || undefined, // Agar yozilmagan bo'lsa @IsOptional() uchun undefined qilamiz
      };

      console.log("NestJS DTO formatidagi ma'lumot:", registerDTO);

      message.success("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
      navigate('/login'); // Ro'yxatdan o'tgach, login sahifasiga otib yuboramiz
    } catch (error: any) {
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
            <h2 className="text-2xl font-bold text-gray-800">Ro'yxatdan O'tish</h2>
            <p className="text-gray-400 text-sm font-normal mt-1">
              Yangi hisob yaratish uchun formani to'ldiring
            </p>
          </div>
        }
      >
        <Form name="register_form" layout="vertical" onFinish={onFinish} requiredMark={false}>
          {/* @IsNotEmpty() */}
          <Form.Item
            name="username"
            label="Foydalanuvchi nomi (Username)"
            rules={[{ required: true, message: 'Iltimos, username kiriting!' }]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="Username kiriting"
              size="large"
            />
          </Form.Item>

          {/* @IsNotEmpty() va @MinLength(6) */}
          <Form.Item
            name="password"
            label="Parol (kamida 6 ta belgi)"
            rules={[
              { required: true, message: 'Iltimos, parol kiriting!' },
              { min: 6, message: "Parol kamida 6 ta belgidan iborat bo'lishi shart!" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="••••••"
              size="large"
            />
          </Form.Item>

          {/* @IsNotEmpty() */}
          <Form.Item
            name="region"
            label="Viloyat (Region)"
            rules={[{ required: true, message: 'Iltimos, viloyatingizni tanlang!' }]}
          >
            <Select
              placeholder="Viloyatni tanlang"
              size="large"
              suffixIcon={<GlobalOutlined className="text-gray-400" />}
            >
              {regions.map((region) => (
                <Option key={region} value={region}>
                  {region}
                </Option>
              ))}
            </Select>
          </Form.Item>

          {/* @IsOptional() */}
          <Form.Item
            name="district"
            label="Tuman/Shahar (District - ixtiyoriy)"
            rules={[{ required: false }]}
          >
            <Input
              prefix={<EnvironmentOutlined className="text-gray-400" />}
              placeholder="Tuman yoki shahar nomi"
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
              Ro'yxatdan o'tish
            </Button>
          </Form.Item>

          <div className="text-center mt-4 text-sm text-gray-500">
            Sizda allaqachon hisob bormi?{' '}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Tizimga kiring
            </Link>
          </div>
        </Form>
      </Card>
    </div>
  );
}
