
import Form from 'react-bootstrap/Form';
import 'bootstrap/dist/css/bootstrap.min.css';
export default function Bai2() {
  return (
    <div>
        <Form.Control size="lg" type="text" placeholder="Input cỡ lớn" />
        <br />
        <Form.Control type="text" placeholder="Input cỡ trung bình" />
        <br />
        <Form.Control size="sm" type="text" placeholder="Input cỡ bé" />
    </div>
  );
}
