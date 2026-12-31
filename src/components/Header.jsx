import React from 'react'
import { Navbar, Container } from 'react-bootstrap'
import { FaNewspaper } from 'react-icons/fa'

function Header() {
  return (
    <div>
    <Navbar bg="dark" variant="dark" className="shadow">
      <Container>
        <Navbar.Brand className="fw-bold">
          <FaNewspaper className="me-2" />
          News Dashboard
        </Navbar.Brand>

        <span className="text-light">
          Article Management System
        </span>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header
