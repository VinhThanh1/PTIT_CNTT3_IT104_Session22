import Alert from 'react-bootstrap/Alert';
import 'bootstrap/dist/css/bootstrap.min.css';
export default function AlertsExample() {
  return (
    <div className="d-flex flex-column gap-3 w-50 mx-auto">
      <Alert variant="success" dismissible>
        Thêm tài khoản thành công.
      </Alert>

      <Alert variant="danger" dismissible>
        Thêm mới tài khoản thất bại.
      </Alert>

      <Alert variant="warning" dismissible>
        Tên không được để trống.
      </Alert>
    </div>
  );
}
