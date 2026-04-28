/**
 * @description 게시글별 댓글 관리 통합 컴포넌트
 * - Axios를 활용한 댓글 목록 조회(GET), 등록(POST), 삭제(POST) API 연동
 * - 상태 관리를 통해 댓글 입력창 확장/축소 및 실시간 카운팅 구현
 * - 사용자 비밀번호 확인을 통한 삭제 권한 검증 로직 포함
 */

import { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';

const CommentSection = ({ postId, onCommentAdded }) => {
    const [comments, setComments] = useState([]);
    const [userId, setUserId] = useState('');
    const [content, setContent] = useState('');
    const [password, setPassword] = useState('');
    const [isExpanded, setIsExpanded] = useState(false); // 입력창 확장 상태 관리

    // 1. 댓글 목록 불러오기 - fetch_comments.php
    const getComments = async () => {
        try {
            const response = await axios.get(`http://mbca2025yjh.dothome.co.kr/podo_api/comments/fetch_comments.php?post_id=${postId}`);
            setComments(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error("댓글 로드 실패:", error);
        }
    };

    useEffect(() => { getComments(); }, [postId]);

    // 2. 댓글 등록 - create_comment.php
    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://mbca2025yjh.dothome.co.kr/podo_api/comments/create_comment.php', {
                post_id: postId, 
                user_id: userId,
                content: content,
                password: password
            }, {
                headers: { 'Content-Type': 'application/json' }
            });
            if (response.data.success) {
                alert(response.data.message);
                setUserId(''); setContent(''); setPassword('');
                setIsExpanded(false); // 댓글 등록 후 입력창 축소

                if (onCommentAdded) onCommentAdded(); //실시간 댓글 카운팅

                getComments(); 
            } else {
                alert("등록 실패: " + response.data.message);
            }
        } catch (error) { alert("댓글 등록 중 오류 발생"); }
    };

    // 3. 댓글 삭제 - delete_comment.php
    const handleDelete = async (commentId) => {
        const inputPw = prompt("댓글 비밀번호를 입력하십시오.");
        if (!inputPw) return;

        try {
            const response = await axios.post('https://mbca2025yjh.dothome.co.kr/podo_api/comments/delete_comment.php', {
                id: commentId,
                password: inputPw
            });
            if (response.data.success) {
                alert(response.data.message);
                getComments();
            } else {
                alert(response.data.message);
            }
        } catch (error) { alert("댓글 삭제 중 오류 발생"); }
    };

    return (
        <CommentWrapper>
            <CommentList>
                {comments.map(c => (
                    <CommentItem key={c.id}>
                        <CommentInfo>
                            <span className="user">@{c.user_id}</span>
                            <p className="text">{c.content}</p>
                        </CommentInfo>
                        
                        {/* 삭제 위로 배치 */}
                        <CommentActionGroup>
                            <small>{c.created_at}</small> 
                            <DelBtn onClick={() => handleDelete(c.id)}>삭제</DelBtn>
                        </CommentActionGroup>
                    </CommentItem>
                ))}
            </CommentList>

            <CommentForm onSubmit={handleCommentSubmit} isExpanded={isExpanded}>
                {/* 인풋칸 한줄만 있고, 클릭하면 커지게 설정 */}
                {isExpanded && (
                    <div className="input-group">
                        <input type="text" placeholder="아이디" value={userId} onChange={e => setUserId(e.target.value)} required />
                        <input type="password" placeholder="비번" value={password} onChange={e => setPassword(e.target.value)} required />
                    </div>
                )}
                <textarea 
                    placeholder="댓글을 작성하세요" 
                    value={content} 
                    onChange={e => setContent(e.target.value)} 
                    onFocus={() => setIsExpanded(true)} // 클릭 시 커짐
                    required 
                />
                {isExpanded && <button type="submit">등록</button>}
            </CommentForm>
        </CommentWrapper>
    );
};


const CommentWrapper = styled.div`
    width: 100%;
    margin-top: 20px;
    padding: 25px;           
    background-color: #fcfcfc; 
    border-radius: 30px;    
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: flex-start; 
    text-align: left;       
`;

const CommentList = styled.div`
    width: 100%;
    margin-bottom: 25px;
`;

const CommentItem = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 0;
    border-bottom: 1px solid #f2f2f2;
`;

const CommentInfo = styled.div`
    flex: 1;
    .user {
        color: #9c4dcc;
        font-weight: bold;
        font-size: 0.9rem;
    }
    .text {
        margin: 5px 0;
        color: #444;
        font-size: 0.95rem;
    }
`;

const CommentActionGroup = styled.div`
    display: flex;
    flex-direction: column; /* 세로 배치 */
    align-items: flex-end;   /* 우측 정렬 */
    gap: 5px; 
    
    small {
        color: #ccc;
        font-size: 0.75rem;
        white-space: nowrap;
    }
`;

const CommentForm = styled.form`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 20px;
    background-color: #fff;
    border-radius: 20px;
    box-sizing: border-box;
    transition: all 0.3s ease;

    .input-group {
        display: flex;
        gap: 10px;
        input {
            flex: 1;
            padding: 10px;
            border-radius: 10px;
            border: 1px solid #eee;
            outline: none;
            &:focus { border-color: #9c4dcc; }
        }
    }

    textarea {
    width: 100%;
    /* 클릭 전 40px, 클릭 후 80px */
    height: ${props => props.isExpanded ? '80px' : '40px'}; 
    padding: 10px 15px;
    border-radius: 12px;
    border: 1px solid #eee;
    resize: none;
    outline: none;
    box-sizing: border-box;
    transition: height 0.3s ease;
    
    overflow: hidden;  /* 내용이 넘쳐도 스크롤바를 숨김 */
    line-height: 1.5;
    display: block;      

    &:focus { border-color: #9c4dcc; }
}

    button {
        width: 100%;
        padding: 10px;
        background-color: #9c4dcc;
        color: white;
        border: none;
        border-radius: 10px;
        font-weight: bold;
        cursor: pointer;
        &:hover { background-color: #7b39a3; }
    }
`;

const DelBtn = styled.button`
    background: none;
    border: none;
    color: #ff4d4d;
    font-size: 0.8rem;
    cursor: pointer;
    padding: 0;
    &:hover { text-decoration: underline; }
`;

export default CommentSection;