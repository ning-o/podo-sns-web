/**
 * @description 기존 게시글 수정 페이지 컴포넌트
 * - useParams를 통해 URL 파라미터에서 게시글 ID를 추출하여 상세 데이터 로드
 * - 기존 데이터 불러오기(GET)와 수정 데이터 전송(POST)의 생명주기 관리
 * - 수정 완료 시 목록 새로고침 및 메인 페이지 네비게이션 처리
 */

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styled from 'styled-components';

const EditPost = ({ onUploadSuccess }) => {
    const { id } = useParams(); // URL에서 게시글 ID 추출
    const navigate = useNavigate();
    
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(true);

    // 1. 페이지 진입 시 기존 글 정보 불러오기
    useEffect(() => {
        const getPostDetail = async () => {
            try {
                // 전체 목록 대신 상세조회 전용 PHP를 호출하여 핀포인트로 데이터 가져오기
                const response = await axios.get(`http://mbca2025yjh.dothome.co.kr/podo_api/posts/get_post_detail.php?id=${id}`);
                
                // 서버에서 성공적으로 데이터를 가져왔는지 확인 (데이터가 존재하고 에러 메시지가 없는 경우)
                if (response.data && !response.data.message) {
                    setTitle(response.data.title);
                    setContent(response.data.content);
                } else {
                    alert('해당 게시글을 찾을 수 없습니다.');
                    navigate('/');
                }
            } catch (error) {
                console.error('데이터 로드 실패:', error);
                alert('서버와 통신 중 오류가 발생했습니다.');
            } finally {
                setLoading(false);
            }
        };
        getPostDetail();
    }, [id, navigate]);

    // 2. 수정 데이터 전송
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const response = await axios.post('https://mbca2025yjh.dothome.co.kr/podo_api/posts/edit_post.php', {
                id,
                title,
                content,
                password
            });

            if (response.data.success) {
                alert(response.data.message);
                onUploadSuccess(); // 목록 새로고침
                navigate('/');      // 홈으로 이동
            } else {
                alert(response.data.message); // 비밀번호 틀림 등 에러 메시지 출력
            }
        } catch (error) {
            alert('서버 통신 오류 발생');
        }
    };

    if (loading) return <p>데이터 로딩 중...</p>;

    return (
        <FormContainer>
            <h2>게시글 수정하기</h2>
            <form onSubmit={handleSubmit}>
                <Input 
                    type="text" 
                    placeholder="제목" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} 
                    required 
                />
                <TextArea 
                    placeholder="내용" 
                    value={content} 
                    onChange={(e) => setContent(e.target.value)} 
                    required 
                />
                <Input 
                    type="password" 
                    placeholder="비밀번호를 입력하십시오" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                />
                <ButtonGroup>
                    <SubmitButton type="submit">수정 완료</SubmitButton>
                    <CancelButton type="button" onClick={() => navigate('/')}>취소</CancelButton>
                </ButtonGroup>
            </form>
        </FormContainer>
    );
};


const FormContainer = styled.div`
    width: 100%;
    max-width: 600px;
    margin: 50px auto;
    padding: 30px;
    background-color: #ffffff;
    border-radius: 40px;
    box-shadow: 0 10px 20px rgba(0,0,0,0.05);
    box-sizing: border-box;

    h2 {
        color: #9c4dcc;
        margin-bottom: 25px;
        text-align: center;
    }
`;

const Input = styled.input`
    width: 100%;
    padding: 15px;
    margin-bottom: 15px;
    border: 1px solid #eee;
    border-radius: 15px;
    background-color: #fcfcfc;
    font-size: 1rem;
    box-sizing: border-box;
    outline: none;

    &:focus {
        border-color: #9c4dcc;
    }
`;

const TextArea = styled.textarea`
    width: 100%;
    height: 250px;
    padding: 15px;
    margin-bottom: 15px;
    border: 1px solid #eee;
    border-radius: 15px;
    background-color: #fcfcfc;
    font-size: 1rem;
    line-height: 1.6;
    resize: none;
    box-sizing: border-box;
    outline: none;

    &:focus {
        border-color: #9c4dcc;
    }
`;

const ButtonGroup = styled.div`
    display: flex;
    gap: 15px;
`;

const SubmitButton = styled.button`
    flex: 2;
    padding: 15px;
    background-color: #9c4dcc;
    color: white;
    border: none;
    border-radius: 15px;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
        background-color: #7b39a3;
    }
`;

const CancelButton = styled.button`
    flex: 1;
    padding: 15px;
    background-color: #eee;
    color: #666;
    border: none;
    border-radius: 15px;
    cursor: pointer;

    &:hover {
        background-color: #ddd;
    }
`;

export default EditPost;