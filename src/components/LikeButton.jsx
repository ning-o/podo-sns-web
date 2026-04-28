/**
 * @description 게시글 좋아요 인터랙션 전용 컴포넌트
 * - Styled-components의 keyframes를 활용한 포도 입자 팝업 애니메이션 구현
 * - 사용자 클릭 시 즉각적인 시각적 피드백(애니메이션)과 서버 통신 병행
 * - 이미지 유무에 따른 플레이스홀더 처리 및 버튼 클릭 최적화
 */

import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import axios from 'axios';

const particlePop = keyframes`
    0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
    100% { transform: translate(var(--tw), var(--th)) scale(1.2); opacity: 0; }
`;

const LikeButton = ({ postId, initialLikes, imageUrl, isPopping, randomPos, onLike }) => {
    return (
        <PostImageContainer className={isPopping ? 'popping' : ''} onClick={onLike}>
            <img src={imageUrl || 'https://via.placeholder.com/180'} alt='포도' />
            {/* 랜덤 포도 입자들 */}
            {isPopping && randomPos.map((pos, i) => (
                <div 
                    key={i} 
                    className="particle" 
                    style={{ '--tw': pos.x, '--th': pos.y }} 
                />
            ))}
        </PostImageContainer>
    );
};

const PostImageContainer = styled.div`
    width: 180px; height: 180px;
    border-radius: 50%;
    position: relative;
    border: 5px solid #9c4dcc;
    cursor: pointer;
    overflow: visible;
    transition: transform 0.1s ease;

    img {
        width: 100%; height: 100%;
        border-radius: 50%;
        object-fit: cover;
    }

    // 클릭 시 경계선까지 같이 작아지게 수정
    &:active { 
        transform: scale(0.95); 
    }

    .particle {
        position: absolute;
        top: 50%; left: 50%;
        width: 12px; height: 12px;
        background-color: #9c4dcc;
        border-radius: 50%;
        pointer-events: none;
        z-index: 10;
        animation: ${particlePop} 0.5s ease-out forwards;
    }
`;

export default LikeButton;