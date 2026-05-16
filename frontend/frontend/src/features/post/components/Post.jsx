import React from 'react'
import { usePost } from '../hooks/usepost'

const Post = ({ user, post }) => {

  const { handlelike, handleunlike } = usePost()

  return (
    <div className="post">

      <div className="user">
        <div className="imgwrap">
          <img src={user?.profileimage || "https://via.placeholder.com/150"} alt="profile" />
        </div>

        <p>{user?.username || "Unknown User"}</p>
      </div>

      <img
        className="post-img"
        src={post.image}
        alt="post"
      />

      <div className="icons">

        <div className="left">

          {/* LIKE BUTTON */}
          <button
            onClick={() => {
              post.isliked
                ? handleunlike(post._id)
                : handlelike(post._id)
            }}
          >
            <svg
              className={post.isliked ? "like" : ""}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12.001 4.52853C14.35 2.42 17.98 2.49 20.2426 4.75736C22.5053 7.02472 22.583 10.637 20.4786 12.993L11.9999 21.485L3.52138 12.993C1.41705 10.637 1.49571 7.01901 3.75736 4.75736C6.02157 2.49315 9.64519 2.41687 12.001 4.52853Z"></path>
            </svg>
          </button>

          {/* COMMENT BUTTON */}
          <button>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M7.29117 20.8242L2 22L3.17581 16.7088C2.42544 15.3056 2 13.7025 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C10.2975 22 8.6944 21.5746 7.29117 20.8242Z"></path>
            </svg>
          </button>

          {/* SHARE BUTTON */}
          <button>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M13 14H11C7.54202 14 4.53953 15.9502 3.03239 18.8107C3.01093 18.5433 3 18.2729 3 18C3 12.4772 7.47715 8 13 8V2.5L23.5 11L13 19.5V14Z"></path>
            </svg>
          </button>

        </div>

        <div className="right">
          <button>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6429 4.07637 22.4089V3C4 2.44772 4.44772 2 5 2Z"></path>
            </svg>
          </button>
        </div>

      </div>

      <div className="caption">
        <p>{post.caption}</p>
      </div>

    </div>
  )
}

export default Post