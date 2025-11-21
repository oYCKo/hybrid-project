import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  Card,
  Container,
  Table,
  Image,
  Button,
  Modal,
  Form,
  ButtonGroup,
  Row,
  Col,
} from "react-bootstrap";

// *** แก้ไข BASE_URL ให้เป็น ID ของตาราง Products (724846) ***
const BASE_URL = "https://api.baserow.io/api/database/rows/table/724846";
const API_TOKEN = "Token pJmbVWCV1NFQ7333Cmqj822hINsyguMW"; // Token ของคุณ ถูกต้องแล้ว

export default function Products() {
  const { type } = useParams();
  // สร้าง state สำหรับเก็บข้อมูลสินค้า
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // เปิด-ปิด Modal
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // State สำหรับแก้ไข และเพิ่มข้อมูล
  const [product, setProduct] = useState({
    id: 0,
    product_name: "",
    product_price: "",
    product_description: "",
    product_amount: 0,
    product_image: "",
    product_type: type,
  });
  const handleInputChange = (field, value) => {
    setProduct((prevProduct) => ({
      ...prevProduct, // คัดลอกค่าเดิม
      [field]: value, // อัพเดตเฉพาะ field ที่เปลี่ยน
    }));
  };

  function listProducts() {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      // *** URL นี้จะใช้ BASE_URL (724846) ที่ถูกต้อง ***
      url: `${BASE_URL}/?user_field_names=true&filter__product_type__equal=${type}`,
      headers: {
        Authorization: API_TOKEN,
      },
    };

    axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        setProducts(response.data.results);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setError("เกิดข้อผิดพลาดในการโหลดข้อมูล");
        setLoading(false);
      });
  }
  // เพิ่มฟังก์ชันสำหรับการแก้ไขข้อมูลสิน้ค้า
  const handleEdit = (obj) => {
    setProduct({
      id: obj.id,
      product_name: obj.product_name || "",
      product_price: obj.product_price || 0,
      product_description: obj.product_description || "",
      product_amount: obj.product_amount || 0,
      product_image: obj.product_image || "",
    });
    setShow(true);
  };

  // เพิ่มฟังก์ชันรีเซ็ต state Product
  const resetProductForm = () => {
    setProduct({
      id: 0,
      product_name: "",
      product_price: "",
      product_description: "",
      product_amount: 0,
      product_image: "",
      product_type: type,
    });
  };

  function createProducts() {
    if (product.product_name.length <= 0) {
      alert("error");
      return false;
    }
    let data = {
      product_name: product.product_name,
      product_price: product.product_price,
      product_description: product.product_description,
      product_amount: product.product_amount,
      product_image: product.product_image,
      product_type: product.product_type,
    };
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      // *** URL นี้จะใช้ BASE_URL (724846) ที่ถูกต้อง ***
      url: `${BASE_URL}/?user_field_names=true`,
      headers: {
        Authorization: API_TOKEN,
      },
      data: data,
    };
    axios
      .request(config)
      .then((response) => {
        setShow(false);
        listProducts();
        resetProductForm();
      })
      .catch((error) => {
        console.log(error);
        setError("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      });
  }

  function updateProducts(row_id) {
    if (product.product_name.length <= 0) {
      alert("error");
      return false;
    }
    let data = {
      product_name: product.product_name,
      product_price: product.product_price,
      product_description: product.product_description,
      product_amount: product.product_amount,
      product_image: product.product_image,
      product_type: product.product_type,
    };
    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      // *** URL นี้จะใช้ BASE_URL (724846) ที่ถูกต้อง ***
      url: `${BASE_URL}/${row_id}/?user_field_names=true`,
      headers: {
        Authorization: API_TOKEN,
      },
      data: data,
    };
    axios
      .request(config)
      .then((response) => {
        setShow(false);
        listProducts();
        resetProductForm();
      })
      .catch((error) => {
        console.log(error);
        setError("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      });
  }

  function deleteProduct(row_id, name) {
    const confirmDelete = window.confirm(
      `คุณต้องการลบข้อมูลของ ${name} ใช่หรือไม่?`
    );
    if (!confirmDelete) {
      return false;
    }
    let config = {
      method: "delete",
      maxBodyLength: Infinity,
      // *** URL นี้จะใช้ BASE_URL (724846) ที่ถูกต้อง ***
      url: `${BASE_URL}/${row_id}/`,
      headers: {
        Authorization: API_TOKEN,
      },
    };
    axios
      .request(config)
      .then((response) => {
        setShow(false);
        listProducts();
        resetProductForm();
      })
      .catch((error) => {
        console.log(error);
        setError("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      });
  }

  // เรียกใช้ฟังก์ชัน listProducts เมื่อคอมโพเนนต์ถูกโหลด
  useEffect(() => {
    listProducts();
  }, [type]);

  return (
    <Container className="p-4">
      <Row>
        <Col>
          <div align="left">
            <h1>รายการสินค้า: {type === "shoe" ? "รองเท้า" : "กระเป๋า"}</h1>
          </div>
        </Col>
        <Col>
          <div align="right">
            <Button
              variant="primary"
              onClick={() => [handleShow(), resetProductForm()]}
            >
              เพิ่มข้อมูล
            </Button>
          </div>
        </Col>
      </Row>

      <Row>
        {products.map((rs, index) => (
          <Col sm={12} md={6} lg={3} key={rs.id}>
            <Card>
              <Card.Img
                variant="top"
                src={rs?.product_image}
                style={{ height: 250 }}
              />
              <Card.Body>
                <Card.Title>{rs?.product_name}</Card.Title>
                <Card.Text>
                  <div> ราคา {rs?.product_price}</div>
                  <div> จำนวน {rs?.product_amount}</div>
                </Card.Text>
                <Button variant="warning" onClick={(e) => handleEdit(rs)}>
                  แก้ไข
                </Button>{" "}
                <Button
                  variant="danger"
                  onClick={(e) => deleteProduct(rs?.id, rs?.product_name)}
                >
                  ลบ
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>ฟอร์มข้อมูลสินค้า</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>ชื่อสินค้า</Form.Label>
            <Form.Control
              type="text"
              placeholder="ชื่อ"
              value={product?.product_name}
              onChange={(e) => handleInputChange("product_name", e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>ราคา</Form.Label>
            <Form.Control
              type="number"
              placeholder="ราคา"
              value={product?.product_price}
              onChange={(e) => handleInputChange("product_price", e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>รายละเอียด</Form.Label>
            <Form.Control
              type="text"
              placeholder="รายละเอียด"
              value={product?.product_description}
              onChange={(e) =>
                handleInputChange("product_description", e.target.value)
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label> จำนวนสินค้า</Form.Label>
            <Form.Control
              type="number"
              placeholder="จำนวนสินค้า"
              value={product?.product_amount}
              onChange={(e) =>
                handleInputChange("product_amount", e.target.value)
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>รูปสินค้า</Form.Label>
            <Form.Control
              type="text"
              placeholder="รูปสินค้า"
              value={product?.product_image}
              onChange={(e) =>
                handleInputChange("product_image", e.target.value)
              }
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            ปิด
          </Button>
          <Button
            variant="primary"
            onClick={() =>
              product?.id > 0
                ? updateProducts(product.id)
                : createProducts()
            }
          >
            บันทึก
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}