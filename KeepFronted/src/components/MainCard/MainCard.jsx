import Card from 'react-bootstrap/Card';

function MainCard({ title = 'Card Title', content = 'Some quick example text', color = '#ffffff' }) {
  return (
    <Card style={{ width: '18rem', backgroundColor: color }}>
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{content}</Card.Text>
      </Card.Body>
    </Card>
  )
}

export default MainCard;