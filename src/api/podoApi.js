/**
 * @description 백엔드(PHP) API 서버와의 통신을 전담하는 Axios 모듈
 * - 서비스 전반의 게시글 및 댓글 데이터 CRUD 인터페이스 정의
 * - API 주소 상수화를 통한 유지보수성 확보 및 비동기(Async/Await) 에ㄴ러 핸들링
 */

import axios from 'axios';

// API 서버 베이스 URL 설정
const API_BASE_URL = 'https://mbca2025yjh.dothome.co.kr/podo_api';

/** =================================================================
 *  1. 게시글 관련 API (Posts)
 *  ================================================================= */

// 전체 게시글 목록 조회
export const fetchPosts = async ()=>{
    try{
        const response = await axios.get(`${API_BASE_URL}/posts/fetch_posts.php`);
        return response.data;
    }catch(error){
        console.error('데이터 수신 중 error', error);
        throw error;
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

// 신규 게시글 등록
export const createPost = async (postData) => {
    try{
        const response = await axios.post(`${API_BASE_URL}/posts/create_post.php`, postData);
        return response.data;
    }catch(error){
        console.error('글 작성 중 error', error);
        throw error;
    }
};


/** =================================================================
 *  2. 댓글 관련 API (Comments)
 *  ================================================================= */

// 특정 게시글의 댓글 목록 조회
export const fetchComments = async(postId)=>{
    try{
        const response = await axios.get(`${API_BASE_URL}/comments/fetch_comments.php?post_id=${postId}`);
        return response.data;
    }catch(error){
        console.error('댓글 수신 중 error', error);
        throw error;
    }
};

// 댓글 등록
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

