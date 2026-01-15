import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { posts_request_pending, posts_request_success, posts_request_failed } from '../redux/actions/postActions';
import axios from 'axios';

const PostApp = () => {
    const dispatch = useDispatch();
    const {loading, data, errorMsg} = useSelector((state)=>state);

    

    useEffect(()=>{
        dispatch(posts_request_pending());
        axios.get("https://gauravgitacc.github.io/postAppData/posts.json")
        .then(res=> dispatch(posts_request_success(res.data)))
        .catch(err => dispatch(posts_request_failed(err)))
    },[])

    if(loading){
        return <h1>Loading ...</h1>
    }

  return (
    <>
    {/* <h1>hh</h1> */}
      {
        data && data.length>0 && data.map((post)=>(
            <div key={post.id}>
                <h1>{post.title}</h1>
                <p>{post.body}</p>
            </div>
        ))
      }
    </>
  )
}

export default PostApp
