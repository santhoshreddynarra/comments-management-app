import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import CommentItem from '../CommentItem'

import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {
    name: '',
    comment: '',
    commentsList: [],
  }

  onChangeName = event => {
    this.setState({name: event.target.value})
  }

  onChangeComment = event => {
    this.setState({comment: event.target.value})
  }

  onAddComment = event => {
    event.preventDefault()

    const {name, comment} = this.state

    if (name !== '' && comment !== '') {
      const backgroundClassName =
        initialContainerBackgroundClassNames[
          Math.floor(
            Math.random() * initialContainerBackgroundClassNames.length,
          )
        ]

      const newComment = {
        id: uuidv4(),
        name,
        comment,
        isLiked: false,
        date: new Date(),
        backgroundClassName,
      }

      this.setState(prevState => ({
        commentsList: [...prevState.commentsList, newComment],
        name: '',
        comment: '',
      }))
    }
  }

  toggleIsLiked = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(eachComment => {
        if (id === eachComment.id) {
          return {
            ...eachComment,
            isLiked: !eachComment.isLiked,
          }
        }

        return eachComment
      }),
    }))
  }

  deleteComment = id => {
    const {commentsList} = this.state

    const filteredCommentsList = commentsList.filter(
      eachComment => eachComment.id !== id,
    )

    this.setState({
      commentsList: filteredCommentsList,
    })
  }

  render() {
    const {name, comment, commentsList} = this.state

    const commentsCount = commentsList.length

    return (
      <div className="app-container">
        <div className="comments-container">
          <div className="top-section">
            <div className="form-container">
              <h1 className="heading">Comments</h1>

              <p className="description">
                Say something about 4.0 Technologies
              </p>

              <form onSubmit={this.onAddComment}>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="input"
                  value={name}
                  onChange={this.onChangeName}
                />

                <textarea
                  placeholder="Your Comment"
                  className="textarea"
                  rows="5"
                  value={comment}
                  onChange={this.onChangeComment}
                />

                <button type="submit" className="button">
                  Add Comment
                </button>
              </form>
            </div>

            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
              className="comments-image"
            />
          </div>

          <hr className="separator" />

          <div className="comments-header">
            <p className="count">{commentsCount}</p>
            <p className="comments-text">Comments</p>
          </div>

          <ul className="comments-list">
            {commentsList.map(eachComment => (
              <CommentItem
                key={eachComment.id}
                commentDetails={eachComment}
                toggleIsLiked={this.toggleIsLiked}
                deleteComment={this.deleteComment}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments
