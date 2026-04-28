import axios from 'axios';

// PHP서버가 돌아가고 있는 기본 주소
const API_BASE_URL = 'https://mbca2025yjh.dothome.co.kr/podo_api';

// 게시글 목록 가져오기 PRD
export const fetchPosts = async ()=>{
    try{
        const response = await axios.get(`${API_BASE_URL}/posts/fetch_posts.php`);
        return response.data;
    }catch(error){
        console.error('데이터 수신 중 error', error);
        throw error; //에러를 상위(App.jsx)로 던져서 처리하게 함
    }
};

// 게시글 삭제
export const deletePost= async(id, password) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/posts/delete_post.php`,{id, password});
        return response.data; //{success : true/false, messasge: "...."}
    }catch(error){
        console.error('글 삭제 중 error', error);
        throw error;
    }
};

// 게시글 쓰기
export const createPost = async (postData) => {
    try{
        const response = await axios.post(`${API_BASE_URL}/posts/create_post.php`, postData);
        return response.data;
    }catch(error){
        console.error('글 작성 중 error', error);
        throw error;
    }
};


// ===============================댓글==================================

// 댓글 조회
export const fetchComments = async(postId)=>{
    try{
        const response = await axios.get(`${API_BASE_URL}/comments/fetch_comments.php?post_id=${postId}`);
        return response.data;
    }catch(error){
        console.error('댓글 수신 중 error', error);
        throw error;
    }
};

// 댓글 쓰기
export const createComment = async(commentData)=>{
    try{
        const response = await axios.post(`${API_BASE_URL}/comments/create_comment.php`, commentData);
        return response.data;
    }catch(error){
        console.error('댓글 작성 중 error', error);
        throw error;
    }
};

// 댓글 삭제
export const deleteComment = async (id, password) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/comments/delete_comment.php`, { id, password });
        return response.data;
    } catch (error) {
        console.error('댓글 삭제 중 error', error);
        throw error;
    }
};

