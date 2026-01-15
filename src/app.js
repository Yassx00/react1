import React from "react";
import { Container, Navbar, Card } from "react-bootstrap"; // Import react-bootstrap components

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark">
          <Navbar.Brand href="#">My React App</Navbar.Brand>
        </Navbar>

        <Container className="mt-3">
          <h1>Welcome to My App</h1>

          <div className="d-flex gap-3 mt-3">
            <Card style={{ width: '18rem' }}>
              <Card.Body>
                <Card.Title>Card 1</Card.Title>
                <Card.Text>This is the first card.</Card.Text>
              </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
              <Card.Body>
                <Card.Title>Card 2</Card.Title>
                <Card.Text>This is the second card.</Card.Text>
              </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }}>
              <Card.Body>
                <Card.Title>Card 3</Card.Title>
                <Card.Text>This is the third card.</Card.Text>
              </Card.Body>
            </Card>
          </div>
        </Container>
      </div>
    </>
  );
}

export default App;
