import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './Home';
import Electronics from './Electronics';
import Jwellery from './Jwellery';
function Routing() {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="/">Navbar</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/electronics">Electronics</Nav.Link>
            <Nav.Link href="/jwallery">Jwallery</Nav.Link>
             <Nav.Link href="/man">Man Cloths</Nav.Link>
            <Nav.Link href="/woman">Woman Cloths</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
     <Routes>
        <Route path='/' Component={Home}></Route>
        <Route path='/electronics' Component={Electronics}></Route>
         <Route path='/jwallery' Component={Jwellery}></Route>
     </Routes>
    </>
  );
}

export default Routing;