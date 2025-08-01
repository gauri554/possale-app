import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Modal, Button, Form } from 'react-bootstrap';
import { useState } from "react";
import { Row, Col, InputGroup } from 'react-bootstrap';
const products = Array.from({ length: 24 }, (_, index) => ({
  id: index + 1,
  name: `Product ${index + 1}`,
  price: Math.floor(Math.random() * 90000 + 10000),
  image: `https://via.placeholder.com/100x100.png?text=P${index + 1}`,
}));



export default function SalesPage() {
  
  const [showModal, setShowModal] = useState(false);

  const handleShow = () => setShowModal(true);
  const handleClose = () => setShowModal(false);


  const products = [
  {
    id: 1,
    name: "ghh",
    price: 140,
    image: "/images/box.svg", // must be in /public/images
  },
  { id: 2, name: "রড", price: 90, image: "/images/box.svg" },
  { id: 3, name: "Pinter plus", price: 99220, image: "/images/box.svg" },
  { id: 4, name: "demo", price: 12, image: "/images/box.svg" },
  { id: 5, name: "SSSSSS", price: 147.50, image: "/images/box.svg" },
  { id: 6, name: "Shirt", price: 118, image: "/images/box.svg" },
  { id: 7, name: "Shirt", price: 116, image: "/images/box.svg" },
  { id: 8, name: "Rr", price: 1000, image: "/images/box.svg" },
  { id: 9, name: "Milk (semi skimmed)", price: 50, image: "/images/box.svg" },
  { id: 10, name: "CCTV", price: 100, image: "/images/box.svg" },
  { id: 11, name: "1.5M High Speed HDTV Super Efficient HDMI Cable - Black", price: 130, image: "/images/box.svg" },
  { id: 12, name: "Airpods Pro 2nd", price: 26000, image: "/images/box.svg" },
  { id: 13, name: "Hp", price: 80000, image: "/images/box.svg" },
  { id: 14, name: "111", price: 20000, image: "/images/box.svg" },
  { id: 15, name: "Apple", price: 12, image: "/images/box.svg" },
  { id: 16, name: "Kelsey Fuller", price: 950, image: "/images/box.svg" },
  { id: 17, name: "napqa", price: 300, image: "/images/box.svg" },
  { id: 18, name: "Coconut", price: 10, image: "/images/box.svg" },
  { id: 19, name: "Sunglass", price: 80, image: "/images/box.svg" },
  { id: 20, name: "Pest", price: 50, image: "/images/box.svg" },
  { id: 21, name: "Brash", price: 40, image: "/images/box.svg" },
  { id: 22, name: "LED Bulb 20W", price: 108, image: "/images/box.svg" },
  { id: 23, name: "Bajri", price: 120, image: "/images/box.svg" },
  { id: 24, name: "Test W1", price: 1500, image: "/images/box.svg" },
  // add more products
];

  return (
    <div className="d-flex flex-column flex-md-row">
      {/* Sidebar */}
      <div style={{ width: "100%", maxWidth: "80px", background: "#f8f9fa" }}></div>

      <div className="flex-grow-1">
        {/* Navbar */}
        <div style={{ height: "80px", background: "#fff", borderBottom: "1px solid #ccc" }}></div>

        {/* Main Content */}
        <div className="container-fluid mt-3">
          <div className="row">
            {/* Quick Action Box */}
            <div className="col-12 col-md-7 mb-3">
              <div className="border rounded p-3 bg-white shadow-sm">
                <h5 className="mb-3 fw-bold">Quick Action</h5>

                <div className="row mb-2">
                  <div className="col-12 col-sm-6 mb-2 mb-sm-0">
                    <input
                      type="text"
                      className="form-control bg-light"
                readOnly
                      placeholder="S-02360"
                      defaultValue="S-02360"
                      readonly
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input type="date" className="form-control" />
                  </div>
                </div>

                <div className=" row align-items-center mb-3">
                    <div className="col-10">
                  <select className="form-select">
                    <option>Select Customer</option>
                  <option>Guest</option>
  <option>নাইম (Wholesaler ₹489,833)</option>
  <option>nitin (Retailer ₹492,126)</option>
  <option>Baka (Retailer ₹45,606)</option>
  <option>Bunty (Retailer ₹107,123.22)</option>
  <option>s (Retailer ₹48,039)</option>
  <option>hamid (Retailer ₹43,033.80)</option>
  <option>javier vasquez (Dealer ₹384,157.50)</option>
  <option>vvvv (Dealer ₹30,490.50)</option>
  <option>aref (Retailer ₹3,447,708.76)</option>
  <option>ABHIK NANDI(ADVOCATE) (Dealer ₹381,323.88)</option>
  <option>adas (Dealer ₹41,029.40)</option></select></div>
   <div className="col-2 text-end">
                    <Button variant="danger" onClick={handleShow} >
          +
        </Button></div>
       
                </div>


                  {/* Modal for creating customer */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Create Customer</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <div className="row">
              <div className="col">
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter Name" />
                </Form.Group>
              </div>
              <div className="col">
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control type="text" placeholder="Enter phone number" />
                </Form.Group>
              </div>
            </div>

            <div className="row">
              <div className="col">
                <Form.Group className="mb-3">
                  <Form.Label>Party Type</Form.Label>
                  <Form.Select>
                    <option>Select one</option>
                    <option>Retailer</option>
                    <option>Dealer</option>
                    <option>Wholesaler</option>
                  </Form.Select>
                </Form.Group>
              </div>
              <div className="col">
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter Email" />
                </Form.Group>
              </div>
            </div>

            <div className="row">
              <div className="col">
                <Form.Group className="mb-3">
                  <Form.Label>Address</Form.Label>
                  <Form.Control type="text" placeholder="Enter Address" />
                </Form.Group>
              </div>
              <div className="col">
                <Form.Group className="mb-3">
                  <Form.Label>Due</Form.Label>
                  <Form.Control type="text" placeholder="Enter Due" />
                </Form.Group>
              </div>
            </div>

            <Form.Group className="mb-3">
              <Form.Label>Image</Form.Label>
              <Form.Control type="file" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Reset
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>

                {/* Product Table */}
                <div className="table-responsive  ">
                  <table className="table table-bordered mb-5">
                    <thead className="table-light text-center">
                      <tr>
  <th>Image</th>
        <th>Items</th>
        <th>Code</th>
        <th>Unit</th>
        <th>Sale Price</th>
        <th>Qty</th>
        <th>Sub Total</th>
        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Add product rows dynamically */}
                    </tbody>
                  </table>
                </div>


<Row className="g-3">
      {/* Left: Payment Section */}
      <Col xs={12} sm={6}>
        <Form.Group as={Row} className="align-items-center mb-2">
          <Form.Label column sm={5} className="mb-0">
            Receive Amount
          </Form.Label>
          <Col sm={7}>
            <Form.Control type="number" defaultValue={0} />
          </Col>
        </Form.Group>

        <Form.Group as={Row} className="align-items-center mb-2">
          <Form.Label column sm={5} className="mb-0">
            Change Amount
          </Form.Label>
          <Col sm={7}>
            <Form.Control type="number" defaultValue={0} />
          </Col>
        </Form.Group>

        <Form.Group as={Row} className="align-items-center mb-2">
          <Form.Label column sm={5} className="mb-0">
            Due Amount
          </Form.Label>
          <Col sm={7}>
            <Form.Control type="number" defaultValue={0} />
          </Col>
        </Form.Group>

        <Form.Group as={Row} className="align-items-center mb-2">
          <Form.Label column sm={5} className="mb-0">
            Payment Type
          </Form.Label>
          <Col sm={7}>
            <Form.Select>
              <option>PIX BRAZIL</option>
              <option>Bkash</option>
              <option>UPI</option>
              <option>Bank</option>
              <option>Cash</option>
              <option>Card</option>
              <option>Check</option>
              <option>Mobile Pay</option>
              <option>Due</option>
            </Form.Select>
          </Col>
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Control as="textarea" placeholder="Type note..." />
        </Form.Group>
         <div className="mb-2 mt-3">
    <button className="btn w-100" style={{ backgroundColor: '#FFA500', color: 'white' }}>Cancel</button>
  </div>
      </Col>

      {/* Right: Subtotal Section */}
      <Col xs={12} sm={6}>
        <div className="d-flex justify-content-between fw-bold mb-2">
          <span>Sub Total:</span>
          <span>₹0</span>
        </div>

        <Row className="mb-2">
          <Col xs={6}>
            <Form.Select>
              <option>Select VAT</option>
            </Form.Select>
          </Col>
          <Col xs={6}>
            <Form.Control type="number" defaultValue={0} />
          </Col>
        </Row>

        <Row className="mb-2">
          <Col xs={6}>
            <Form.Select>
              <option>Flat (₹)</option>
              <option>Percent (%)</option>
            </Form.Select>
          </Col>
          <Col xs={6}>
            <Form.Control type="number" defaultValue={0} />
          </Col>
        </Row>

        <Form.Group as={Row} className="align-items-center mb-2">
          <Form.Label column sm={5} className="mb-0">
            Shipping Charge
          </Form.Label>
          <Col sm={7}>
            <Form.Control type="number" defaultValue={0} />
          </Col>
        </Form.Group>

        <div className="d-flex justify-content-between fw-bold mt-2">
          <span>Total Amount:</span>
          <span>₹0</span>
        </div>

        <div className="d-flex justify-content-between mt-1">
          <span>Rounding(+/-):</span>
          <span>₹0</span>
        </div>

        <div className="d-flex justify-content-between fw-bold mt-2 fs-5">
          <span>Payable Amount:</span>
          <span>₹0</span>
        </div>
          <div className="mb-2 mt-1">
    <button className="btn btn-danger w-100" style={{  color: 'white' }}>Save</button>
  </div>
      </Col>
    </Row>

</div> 
</div>
            
            <div className="col-12 col-md-5">
              <div className="d-flex flex-column flex-sm-row justify-content-between mb-2 gap-2">
                <input
                  type="text"
                  placeholder="Search product..."
                  className="form-control"
                />
                <button className="btn" style={{ backgroundColor: '#FFA500', color: 'white' }}>Category</button>
                <button className="btn btn-primary">Brand</button>
              </div>

              <div style={{ maxHeight: "500px", overflowY: "auto" }} className="row g-2">
                {products.map((product) => (
                  <div className="col-6 " key={product.id}>
                    <div className="border rounded p-2 text-center h-100 product-hover">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid mb-2 product-hover"
                        style={{ height: "100px", objectFit: "contain" }}
                      />
                      <p className="mb-1 small">{product.name}</p>
                      <strong>₹{product.price.toLocaleString()}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
 
  </div>

  
  );
}
