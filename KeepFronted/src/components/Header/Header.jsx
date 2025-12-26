import React, { useState } from 'react';
import { Form, InputGroup } from 'react-bootstrap';

function Header({ searchTerm, setSearchTerm }) {
  return (
    <header className="bg-white border-bottom sticky-top">
      <div className="container-fluid px-4 py-3">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <h1 className="h3 mb-0 me-4 text-warning">
              <i className="bi bi-sticky-fill"></i> Keep
            </h1>
          </div>
          
          <div className="flex-grow-1 mx-4" style={{ maxWidth: '600px' }}>
            <InputGroup>
              <InputGroup.Text>
                <i className="bi bi-search"></i>
              </InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-start-0"
              />
            </InputGroup>
          </div>
          
          <div className="d-flex align-items-center">
            <button className="btn btn-light me-2">
              <i className="bi bi-grid-3x3-gap"></i>
            </button>
            <button className="btn btn-light">
              <i className="bi bi-person-circle"></i>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
