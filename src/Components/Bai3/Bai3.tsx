import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Bai3() {
  return (
    <div className="d-flex gap-2 justify-content-center">
      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS8Pc3OZud5oqjG3U8eJphiMgTJZOeivgA9clXImop6KLx-0Wz-ud5Wnp41GSQNNGcuNX7h5kM3I7frf7bP2fQ2NY0E0ZUEAkwMw-D9sbQN" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center">
            <Button variant="primary">Xem chi tiết</Button>
            <span>30.000.000 đ</span>
          </div>
      </Card.Body>
    </Card>

    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS8Pc3OZud5oqjG3U8eJphiMgTJZOeivgA9clXImop6KLx-0Wz-ud5Wnp41GSQNNGcuNX7h5kM3I7frf7bP2fQ2NY0E0ZUEAkwMw-D9sbQN" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
         <div className="d-flex justify-content-between align-items-center">
            <Button variant="primary">Xem chi tiết</Button>
            <span>30.000.000 đ</span>
          </div>
    
      </Card.Body>
    </Card>
    </div>
  )
}
