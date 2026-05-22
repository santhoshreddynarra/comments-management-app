import {formatDistanceToNow} from 'date-fns'

import './index.css'

const CommentItem = props => {
  const {commentDetails, toggleIsLiked, deleteComment} = props

  const {id, name, comment, isLiked, date, backgroundClassName} = commentDetails

  const likedImageUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  const likeClassName = isLiked ? 'active-like' : ''

  const initial = name[0].toUpperCase()

  const postedTime = formatDistanceToNow(date)

  const onClickLike = () => {
    toggleIsLiked(id)
  }

  const onDelete = () => {
    deleteComment(id)
  }

  return (
    <li className="comment-item">
      <div className="comment-top-section">
        <div className={`initial-container ${backgroundClassName}`}>
          <p className="initial">{initial}</p>
        </div>

        <div className="comment-details">
          <div className="name-time-container">
            <p className="name">{name}</p>
            <p className="time">{postedTime} ago</p>
          </div>

          <p className="comment">{comment}</p>
        </div>
      </div>

      <div className="buttons-container">
        <button type="button" className="like-button" onClick={onClickLike}>
          <img src={likedImageUrl} alt="like" className="like-image" />

          <p className={likeClassName}>Like</p>
        </button>

        <button
          type="button"
          className="delete-button"
          data-testid="delete"
          onClick={onDelete}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="delete-image"
          />
        </button>
      </div>
    </li>
  )
}

export default CommentItem
