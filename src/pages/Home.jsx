import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {fetchArticles,addArticle,deleteArticle,updateArticle} from '../Redux/Slice/articleSlice'
import {Container,Row,Col,Card,Button,Form,Spinner,Modal} from 'react-bootstrap'
import { FaEdit, FaTrash } from 'react-icons/fa'
import { MdAddCircle } from "react-icons/md";




function Home() {

  const dispatch = useDispatch()
  const { articles, loading, error } = useSelector(state => state.articles)
  const [search, setSearch] = useState('')

  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)

  const [formData, setFormData] = useState({
    title: '',
    desc: '',
    season: '',
    number: ''
  })

  useEffect(() => {
    dispatch(fetchArticles())
  }, [])

  const filteredArticles = articles.filter(article =>
    article.title?.toLowerCase().includes(search.toLowerCase())
  )

  const handleSubmit = e => {
    e.preventDefault()

    const article = {
      ...formData,
      season: Number(formData.season),
      number: Number(formData.number)
    }

    if (editId) {
      dispatch(updateArticle({
        ...article,
        id: editId
      }))
    } else {
      dispatch(addArticle(article))
    }

    setShowModal(false)
    setEditId(null)

    setFormData({
      title: '',
      desc: '',
      season: '',
      number: ''
    })
  }

  const handleEdit = article => {
    setEditId(article.id)

    setFormData({
      title: article.title || '',
      desc: article.desc || '',
      season: article.season || '',
      number: article.number || ''
    })

    setShowModal(true)
  }

  const handleAdd = () => {
    setEditId(null)

    setFormData({
      title: '',
      desc: '',
      season: '',
      number: ''
    })

    setShowModal(true)
  }
    return (
        <div>
            <Container className="py-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <p className="text-muted">
                            Manage your articles
                        </p>
                    </div>

                    <Button variant="primary" onClick={handleAdd}>
                        <MdAddCircle className="me-2" />
                        Add Article
                    </Button>
                </div>

                <Row className="mb-4">
                    <Col md={6}>
                        <Form.Control
                            type="text"
                            placeholder="Search articles by title..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </Col>
                </Row>

                {loading && (
                    <div className="text-center">
                        <Spinner animation="border" />
                        <p>Loading articles...</p>
                    </div>
                )}

                {error && (
                    <p className="text-danger">{error}</p>
                )}

                {!loading && !error && (
                    <Row>
                        {filteredArticles.map(article => (
                            <Col md={4} className="mb-4" key={article.id}>
                                <Card className="h-100 shadow-sm">
                                    <Card.Body>
                                        <Card.Title>
                                            {article.title}
                                        </Card.Title>
                                        <Card.Text>
                                            {article.desc}
                                        </Card.Text>
                                        <p>
                                            <strong>Season:</strong> {article.season}
                                        </p>
                                        <p>

                                            <strong>Episode:</strong> {article.number}
                                        </p>

                                    </Card.Body>

                                    <Card.Footer className="d-flex justify-content-between">

                                        <Button
                                            variant="warning"
                                            size="sm"
                                            onClick={() => handleEdit(article)}
                                        >
                                            <FaEdit /> Edit
                                        </Button>

                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => dispatch(deleteArticle(article.id))}
                                        >
                                            <FaTrash /> Delete
                                        </Button>

                                    </Card.Footer>

                                </Card>

                            </Col>
                        ))}

                        {filteredArticles.length === 0 && (
                            <p className="text-center text-muted">
                                No articles found
                            </p>
                        )}
                    </Row>
                )}
                <Modal
                    show={showModal}
                    onHide={() => setShowModal(false)}
                >

                    <Modal.Header closeButton>
                        <Modal.Title>
                            {editId ? 'Edit Article' : 'Add Article'}
                        </Modal.Title>
                    </Modal.Header>

                    <Modal.Body>

                        <Form onSubmit={handleSubmit}>

                            <Form.Group className="mb-3">
                                <Form.Label>Title</Form.Label>

                                <Form.Control
                                    required
                                    value={formData.title}
                                    onChange={e =>
                                        setFormData({
                                            ...formData,
                                            title: e.target.value
                                        })
                                    }
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Description</Form.Label>

                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    required
                                    value={formData.desc}
                                    onChange={e =>
                                        setFormData({
                                            ...formData,
                                            desc: e.target.value
                                        })
                                    }
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Season Number</Form.Label>

                                <Form.Control
                                    type="number"
                                    required
                                    value={formData.season}
                                    onChange={e =>
                                        setFormData({
                                            ...formData,
                                            season: e.target.value
                                        })
                                    }
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Episode Number</Form.Label>
                                <Form.Control
                                    type="number"
                                    required
                                    value={formData.number}
                                    onChange={e =>
                                        setFormData({
                                            ...formData,
                                            number: e.target.value
                                        })
                                    }
                                />
                            </Form.Group>
                            <Button type="submit" variant="primary">
                                {editId ? 'Update Article' : 'Add Article'}
                            </Button>
                        </Form>
                    </Modal.Body>
                </Modal>
            </Container>
        </div>
    )
}

export default Home
