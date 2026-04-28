/* 통합 포스트 컴포넌트 */
import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import CommentSection from './CommentSection';
import axios from 'axios';
import LikeButton from './LikeButton';

const Posts = ({post, onDelete, index})=>{
    const navigate = useNavigate();
    const [showComments, setShowComments] = useState(false);
    const [commentCount, setCommentCount] = useState(0);
    
    const [likes, setLikes] = useState(Number(post.likes) || 0);
    const [isPopping, setIsPopping] = useState(false);
    const [randomPos, setRandomPos] = useState([]);

    const isLeft = index % 2 === 0;

    useEffect(() => {
        setLikes(Number(post.likes) || 0);
    }, [post.likes]);

    useEffect(() => {
        const fetchCount = async () => {
            try {
                const res = await axios.get(`https://mbca2025yjh.dothome.co.kr/podo_api/comments/fetch_comments.php?post_id=${post.id}`);
                if (Array.isArray(res.data)) {
                    setCommentCount(res.data.length);
                }
            } catch (err) {
                console.error('갯수 파악 실패', err);
            }
        };
        fetchCount();
    }, [post.id]);

    const handleCommentAdded = ()=>{
        setCommentCount(prev => Number(prev) + 1);
    }

    const handleLike = async () => {
        const newPos = Array.from({length: 5}, ()=>({
            x: Math.floor(Math.random() * 200 - 100) + 'px',
            y: Math.floor(Math.random() * -150 - 50) + 'px'
        }))
        setRandomPos(newPos);
        setIsPopping(true);
        setTimeout(()=>setIsPopping(false), 500);
        
        setLikes(prev=>prev+1);
        try{
            await axios.post('http://mbca2025yjh.dothome.co.kr/podo_api/posts/like_post.php', { id: post.id });
        }catch(err){
            console.error("좋아요 보고 실패", err);
        }
    };

    return(
        <>
            <PostContainer isLeft={isLeft}>
                <LikeButton 
                    imageUrl={post.image_url} 
                    isPopping={isPopping} 
                    randomPos={randomPos} 
                    onLike={handleLike} 
                />

                <PostContent isLeft={isLeft}>
                    <DateLabel isLeft={isLeft}>{post.created_at}</DateLabel>
                    
                    <LikeTag isLeft={isLeft}>🍇 좋아요 {likes}</LikeTag>

                    <div className='user-info'>@{post.user_id}</div>

                    <h3>{post.title}</h3>
                    <p>{post.content}</p>

                    <ButtonGroup isLeft={isLeft}>
                        <CommentButton onClick={() => setShowComments(!showComments)}>
                            {showComments 
                                ? '댓글닫기' 
                                : (commentCount > 0 ? `댓글 ${commentCount}` : '댓글')
                            }
                        </CommentButton>
                        <EditButton onClick={() => navigate(`/edit/${post.id}`)}>수정</EditButton>
                        <DeleteButton onClick={()=>onDelete(post.id)}>삭제</DeleteButton>
                    </ButtonGroup>
                </PostContent>
            </PostContainer>

            {showComments && (
                <CommentSection 
                    postId={post.id}
                    onCommentAdded={handleCommentAdded}
                />
            )}
        </>
    );
}

const PostContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 40px;
    margin: 50px auto; /* PC에서도 중앙 정렬 유지 */
    padding: 25px;
    background-color: #ffffff;
    border-radius: 40px;
    box-shadow: 0 10px 20px rgba(0,0,0,0.05);
    width: 100%;
    max-width: 800px; /* 너무 퍼지지 않게 한계 설정 */
    box-sizing: border-box;

    flex-direction: ${props => props.isLeft ? 'row' : 'row-reverse'};

    @media (max-width: 768px) {
        flex-direction: column !important;
        gap: 20px;
        padding: 20px;
        margin: 30px auto; /* 상하 여백 주면서 가로 중앙 정렬 */
        border-radius: 25px;
        width: 92%; /* 양옆 여백 균형을 위해 수치 조정 */
    }
`;

const PostContent = styled.div`
    flex: 1;
    position: relative;
    min-height: 180px;
    text-align: ${props => props.isLeft ? 'left' : 'right'};
    padding-left: ${props => props.isLeft ? '0' : '20px'};
    padding-right: ${props => props.isLeft ? '20px' : '0'};

    @media (max-width: 768px) {
        min-height: auto;
        padding: 0;
        text-align: center; /* 모바일에서는 중앙 정렬 */
        width: 100%;
    }

    .user-info{
        color: #9c4dcc;
        font-weight: bold;
        margin-bottom: 5px;
    }
    h3{
        color: #333;
        font-size: 1.4rem;
        margin-bottom: 10px;
    }
    p{
        color: #666;
        line-height: 1.6;
    }
`;

const DateLabel = styled.small`
    position: absolute;
    top: 0;
    ${props => props.isLeft ? 'right: 0;' : 'left: 0;'}
    color: #ccc;
    font-size: 0.8rem;

    @media (max-width: 768px) {
        position: static;
        display: block;
        margin-top: 20px;
        text-align: center; /* 모바일 중앙 정렬 */
    }
`;

const LikeTag = styled.div`
    position: absolute;
    top: 25px; /* 작성일자와의 여백에 영향줌 */
    ${props => props.isLeft ? 'right: 0;' : 'left: 0;'}
    font-size: 0.85rem;
    color: #9c4dcc;
    font-weight: bold;
    background: #f3e5f5;
    padding: 2px 8px;
    border-radius: 10px;

    @media (max-width: 768px) {
        position: static;
        display: inline-block;
        margin-top: 10px; /* 모바일에서도 위 요소와 간격 추가 */
    }
`;

const ButtonGroup = styled.div`
    display: flex;
    gap: 10px;
    margin-top: 40px;
    justify-content: ${props => props.isLeft ? 'flex-end' : 'flex-start'};

    @media (max-width: 768px) {
        justify-content: center; /* 모바일 버튼 중앙 정렬 */
        margin-top: 25px;
    }
`;

const CommentButton = styled.button`
    padding: 6px 14px;
    background-color: white;
    color: #9c4dcc;
    border: 1px solid #9c4dcc;
    border-radius: 15px;
    cursor: pointer;
    font-size: 0.8rem;
    transition: all 0.2s;
    &:hover { background-color: #f3e5f5; transform: translateY(-2px); }
`;

const DeleteButton = styled.button`
    padding: 6px 14px;
    background: none; 
    color: #ff4d4d; 
    border: 1px solid #ff4d4d;
    border-radius: 15px;
    cursor: pointer;
    font-size: 0.8rem;
    transition: all 0.2s;
    &:hover { background: #ff4d4d; color: white; transform: translateY(-2px); }
`;

const EditButton = styled.button`
    padding: 6px 14px;
    background-color: white;
    color: #9c4dcc;
    border: 1px solid #9c4dcc;
    border-radius: 15px;
    cursor: pointer;
    font-size: 0.8rem;
    transition: all 0.2s;
    &:hover { background-color: #7b39a3; color: white; transform: translateY(-2px); }
`;

export default Posts;