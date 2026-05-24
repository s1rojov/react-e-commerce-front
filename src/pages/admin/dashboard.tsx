import { Card, Row, Col, Statistic } from "antd";
import {
  ArrowUpOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Dashboard Statistika
      </h1>
      <Row gutter={16}>
        <Col span={8}>
          <Card hoverable>
            <Statistic
              title="Umumiy Savdo"
              value={11289}
              precision={2}
              valueStyle={{ color: "#3f8600" }}
              prefix={<DollarOutlined />}
              suffix="USD"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card hoverable>
            <Statistic
              title="Buyurtmalar"
              value={45}
              valueStyle={{ color: "#0958d9" }}
              prefix={<ShoppingCartOutlined />}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card hoverable>
            <Statistic
              title="Mahsulotlar soni"
              value={3}
              valueStyle={{ color: "#d4380d" }}
              prefix={<ShoppingOutlined />}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
