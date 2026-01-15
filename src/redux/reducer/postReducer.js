import { POSTS_REQUEST_PENDING, POST_REQUEST_FAILED, POST_REQUEST_SUCCESS } from "../actions/actionTypes";

let initialState = {
    loading: false,
    data: [],
    errorMsg: ""
}

const postReducer=(state=initialState, action)=>{
    if(action.type==POSTS_REQUEST_PENDING){
        return {
            ...state,
            loading: true,
            errorMsg:"",
            data: [],
        }
    }

    else if(action.type==POST_REQUEST_SUCCESS){
        return {
            ...state,
            loading: false,
            data: action.payload  
        }
    }

    else if(action.type== POST_REQUEST_FAILED){
        return {
            ...state, 
            loading: false,
            errorMsg: action.payload,
        }
    }
    else{
        return state;
    }
}

export default postReducer