import { POST_REQUEST_SUCCESS, POSTS_REQUEST_PENDING, POST_REQUEST_FAILED } from "./actionTypes";

const posts_request_pending = ()=>{
    return {
        type: POSTS_REQUEST_PENDING
    }
}

const posts_request_success = (posts)=>{
    return {
        type: POST_REQUEST_SUCCESS,
        payload: posts
    }
}

const posts_request_failed = (error)=>{
    return {
        type: POST_REQUEST_FAILED,
        payload: error
    }
}

export {posts_request_pending, posts_request_failed, posts_request_success}