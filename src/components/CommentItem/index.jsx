import {formatDistanceToNow} from 'date-fns'

import './index.css'

const CommentItem = props => {
  const {commentDetails, deleteComment, changeLikeStatus} = props
  const {id, name, comment, initialClassName, date, isLiked} = commentDetails
  const initial = name ? name[0].toUpperCase() : ''

  const postedTime = formatDistanceToNow(date)
  const passCommentId = () => {
    deleteComment(id)
  }

  const passLikeId = () => {
    changeLikeStatus(id)
  }

  return (
    <li className="comment-item">
      <div className="comment-container">
        <div className={initialClassName}>
          <p className="initial">{initial}</p>
        </div>
        <div>
          <div className="username-time-container">
            <p className="username">{name}</p>
            <p className="time">{postedTime} ago</p>
          </div>
          <p className="comment">{comment}</p>
        </div>
      </div>
      <div className="buttons-container">
        <div className="like-container">
          <button type="button" onClick={passLikeId}>
            {isLiked ? (
              <img
                className="like-image"
                src="https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png"
                alt="like"
              />
            ) : (
              <img
                className="like-image"
                src="https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png"
                alt="like"
              />
            )}
          </button>
        </div>
        <button
          className="button"
          type="button"
          onClick={passCommentId}
          data-testid="delete"
        >
          <img
            className="delete"
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
          />
        </button>
      </div>
      <hr className="comment-line" />
    </li>
  )
}

export default CommentItem
