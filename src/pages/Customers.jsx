import React, { useEffect, useState } from "react";
import {
  Card,
  Container,
  Table,
  Image,
  Button,
  Modal,
  Form,
  ButtonGroup
} from "react-bootstrap";
import axios from "axios";

export default function Customers() {
  // สร้าง state สำหรับเก็บข้อมูลลูกค้า
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [customer, setCustomer] = useState({
    id: 0,
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    avartar: "",
    birthday: "",
    address: "",
  });

  const handleInputChange = (field, value) => {
    setCustomer((prevCustomer) => ({
      ...prevCustomer, // คัดลอกค่าเดิม
      [field]: value, // อัพเดตเฉพาะ field ที ่เปลี ่ยน
    }));
  };

  function listCustomers() {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: "https://api.baserow.io/api/database/rows/table/709214/?user_field_names=true",
      headers: {
        Authorization: "Token cWdG4gbbCthsimh1lwOWRzvVLUXv0nng",
      },
    };

    axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        // เก็บข้อมูลลูกค้าใน state
        setCustomers(response.data.results);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setError("เกิดข้อผิดพลาดในการโหลดข้อมูล");
        setLoading(false);
      });
  }

  function createCustomers() {
     if(customer.first_name.length <=0 || customer.last_name.length <= 0){
      alert("error");
       return false;
    }

    let data = {
      first_name: customer.first_name,
      last_name: customer.last_name,
      phone: customer.phone,
      email: customer.email,
      avartar: customer.avartar,
      birthday: customer.birthday,
      address: customer.address,
    };

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://api.baserow.io/api/database/rows/table/709214/?user_field_names=true",
      headers: {
        Authorization: "Token cWdG4gbbCthsimh1lwOWRzvVLUXv0nng",
      },
      data: data,
    };
    axios
      .request(config)
      .then((response) => {
        setShow(false); ///ปิด Modal
        listCustomers(); ///โหลด Data ใหม่หลังจากบันทึกข้อมูลเสร็จ
        resetCustomerForm();
      })
      .catch((error) => {
        console.log(error);
        setError("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      });
  }

     // เพิ่มฟังก์ชันสำหรับการแก้ไขข้อมูลลูกค้า
  const handleEdit = (selectedCustomer) => {
    setCustomer({
      id: selectedCustomer.id,
      first_name: selectedCustomer.first_name || "",
      last_name: selectedCustomer.last_name || "",
      phone: selectedCustomer.phone || "",
      email: selectedCustomer.email || "",
      avartar: selectedCustomer.avartar || "",
      birthday: selectedCustomer.birthday || "",
      address: selectedCustomer.address || "",
    });
    setShow(true);
  };

 function updateCustomers(row_id) {
   let data = {
      first_name: customer.first_name,
      last_name: customer.last_name,
      phone: customer.phone,
      email: customer.email,
      avartar: customer.avartar,
      birthday: customer.birthday,
      address: customer.address,
    };

    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      url: `https://api.baserow.io/api/database/rows/table/709214/${row_id}/?user_field_names=true`,
      headers: {
        Authorization: "Token cWdG4gbbCthsimh1lwOWRzvVLUXv0nng",
      },
      data: data,
    };
    axios
      .request(config)
      .then((response) => {
        setShow(false); ///ปิด Modal
        listCustomers(); ///โหลด Data ใหม่หลังจากบันทึกข้อมูลเสร็จ
           resetCustomerForm();
      })
      .catch((error) => {
        console.log(error);
        setError("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      });
  
 }

 function deleteCustomers(row_id,firstName) {
    const confirmDelete = window.confirm(
      `คุณต้องการลบข้อมูลของ ${firstName} ใช่หรือไม่?`
    );
    if (!confirmDelete) {
     return false;
  }

    let config = {
      method: "delete",
      maxBodyLength: Infinity,
      url: `https://api.baserow.io/api/database/rows/table/709214/${row_id}/`,
      headers: {
        Authorization: "Token cWdG4gbbCthsimh1lwOWRzvVLUXv0nng",
      },
    };
    axios
      .request(config)
      .then((response) => {
        // เก็บข้อมูลลูกค้าใน state
        setShow(false);
        listCustomers();
        resetCustomerForm();
      })
      .catch((error) => {
        console.log(error);
        setError("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      });
  }

  // เพิ่มฟังก์ชันรีเซ็ต state customer
  const resetCustomerForm = () => {
    setCustomer({
      id: 0,
      first_name: "",
      last_name: "",
      phone: "",
      email: "",
      avartar: "",
      birthday: "",
      address: "",
    });
  };


  // เรียกใช้ฟังก์ชัน listCustomers เมื่อคอมโพเนนต์ถูกโหลด
  useEffect(() => {
    listCustomers();
  }, []);

  return (
    <Container className="p-4">
      <Card>
        <Card.Header>
          <Button variant="primary" onClick={(e)=>[handleShow(),resetCustomerForm()]}>
            เพิ่มข้อมูล
          </Button>
        </Card.Header>
        <Card.Body>
          {loading ? (
            <p>กำลังโหลดข้อมูล...</p>
          ) : error ? (
            <p className="text-danger">{error}</p>
          ) : (
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>#</th>
                  <th>รูปประจำตัว</th>
                  <th>ชื่อ - นามสกุล</th>
                  <th>เบอร์โทร</th>
                  <th>อีเมล</th>
                  <th>วันเกิด</th>
                  <th>ที่อยู่</th>
                  <th>จัดการ</th>
                </tr>
              </thead>
              <tbody>
                {customers.length > 0 ? (
                  customers.map((customer, index) => (
                    <tr key={customer.id || index}>
                      <td>{index + 1}</td>
                      <td align="center">
                        {" "}
                        <Image
                          src={customer.avartar}
                          roundedCircle
                          thumbnail
                          style={{ width: 100, height: 100 }}
                        />
                      </td>
                      <td>
                        {customer.first_name || "-"} {customer.last_name || "-"}
                      </td>
                      <td>{customer.phone || "-"}</td>
                      <td>{customer.email || "-"}</td>
                      <td>{customer.birthday || "-"}</td>
                      <td>{customer.address || "-"}</td>
                      <td>
                        <ButtonGroup>
                          <Button variant="warning" onClick={(e)=> handleEdit(customer)}>แก้ไข</Button>
                          <Button variant="danger" onClick={(e)=> deleteCustomers(customer.id,customer.first_name)}>ลบ</Button>
                        </ButtonGroup>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center">
                      ไม่พบข้อมูลลูกค้า
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>ฟอร์มข้อมูลลูกค้า</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>ชื่อ {customer?.first_name}</Form.Label>
            <Form.Control
              type="text"
              placeholder="โปรดระบุชื่อ"
              value={customer?.first_name}
              onChange={(e) => handleInputChange("first_name", e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>นามสกุล</Form.Label>
            <Form.Control
              type="text"
              placeholder="โปรดระบุนามสกุล"
              value={customer?.last_name}
              onChange={(e) => handleInputChange("last_name", e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>เบอร์โทร</Form.Label>
            <Form.Control
              type="tel"
              placeholder="โปรดระบุเบอร์โทร"
              value={customer?.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="โปรดระบุ Email"
             value={customer?.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>วันเกิด</Form.Label>
            <Form.Control
              type="date"
               value={customer?.birthday}
              onChange={(e) => handleInputChange("birthday", e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>ที่อยู่</Form.Label>
            <Form.Control
              type="text"
              placeholder="โปรดระบุที่อยู่"
              value={customer?.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>รูปลูกค้า</Form.Label>
            <Form.Control
              type="url"
              value={customer?.avartar}
              onChange={(e) => handleInputChange("avartar", e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            ปิด
          </Button>
          <Button variant="primary" onClick={()=> customer?.id > 0 ? updateCustomers(customer.id)  : createCustomers()}>
            บันทึก
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
