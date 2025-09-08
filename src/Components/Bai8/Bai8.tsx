
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function Exercise08() {
    return (
        <div className='w-50 mx-auto'>
            <h1 className='d-flex justify-content-center'>Đăng ký tài khoản</h1>
            <Form>
                <div className='d-flex gap-5'>
                    <Form.Group className="mb-3 w-100 mx-auto" controlId="formBasicEmail">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" placeholder="Nhập email" />
                    </Form.Group>

                    <Form.Group className="mb-3 w-100 mx-auto" controlId="formBasicPassword">
                        <Form.Label>Mật khẩu</Form.Label>
                        <Form.Control type="password" placeholder="Nhập mật khẩu" />
                    </Form.Group>
                </div>
                <Form.Group className="mb-3 w-70" controlId="formBasicName">
                    <Form.Label>Họ và tên</Form.Label>
                    <Form.Control type="name" placeholder="Ví dụ: Nguyễn Văn A" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicAddress">
                    <Form.Label>Địa chỉ</Form.Label>
                    <Form.Control type="text" placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
                </Form.Group>

                <div className='d-flex gap-3 '>
                    <Form.Group className="mb-3 w-100 mx-auto">
                        <Form.Label htmlFor="disabledSelect">Thành phố</Form.Label>
                        <Form.Select id="disabledSelect">
                            <option>Hà Nội</option>
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3 w-100 mx-auto">
                        <Form.Label htmlFor="disabledSelect">Quận</Form.Label>
                        <Form.Select id="disabledSelect">
                            <option>Thanh Xuân</option>
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3 w-100 mx-auto">
                        <Form.Label>Mã bưu điện</Form.Label>
                        <Form.Control type="text"/>
                    </Form.Group>
                </div>
                <div className='d-flex justify-content-center'>
                    <Button type="submit" className='w-50'>Submit</Button>
                </div>
            </Form>
        </div>
    )
}