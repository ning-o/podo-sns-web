/**
 * @description 상단 네비게이션 바 컴포넌트
 * - 조건부 렌더링을 통해 현재 페이지(홈/글쓰기)에 맞는 최적화된 메뉴 노출
 * - 홈 화면: 검색창 및 글쓰기 버튼 활성화
 * - 글쓰기 화면: 이전 페이지로 돌아가기 버튼 활성화
 * - Glassmorphism(반투명) 디자인 적용 및 상단 고정 레이아웃 구현
 */

import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";

const Navigation = ({searchTerm, setSearchTerm})=>{ // 부모한테 검색상태 전달 받음

    const location = useLocation();

    return (
        <NavSection>
            <LeftSection>
                {/* 로고 영역 */}
                <LogoLink to="/">
                    <span className="emoji">🍇</span>
                    <span className="text">PODO</span>
                </LogoLink>
                
                {location.pathname === '/write' &&(
                    <BackLink to='/'>〈 </BackLink>
                )}
            </LeftSection>

            {location.pathname === '/' &&(
                <SearchSection>
                    <SearchInput
                        type="text" 
                        placeholder="ID, 제목, 내용 검색..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </SearchSection>
            )}

            <RightSection>
                {location.pathname === '/' &&(
                    <StyledLink to="/write" className="write-btn">✎ 글 작성</StyledLink>
                )}
            </RightSection>
        </NavSection>
    );
};

const NavSection = styled.nav`
    position: fixed; // 화면 상단 고정
    top: 20px;
    left: 50%;
    transform: translateX(-50%);

    width: calc(100% - 40px);
    max-width: 800px;

    height: 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 25px;
    z-index: 1000;

    background: rgba(255, 255, 255, 0.7); // 반투명 흰색
    backdrop-filter: blur(12px); // 배경 흐림 처리
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.3); // 유리의 얇은 테두리 느낌
    border-radius: 30px; 
    box-shadow: 0 8px 32px 0 rgba(156, 77, 204, 0.15);
`;

// 검색어 입력창
const SearchInput = styled.input`
    width: 100%;
    max-width: 300px;
    padding: 8px 15px;
    border-radius: 15px;
    border: 1px solid rgba(156, 77, 204, 0.2);
    background: rgba(255, 255, 255, 0.5);
    outline: none;
    font-size: 0.85rem;
    color: #333;
    transition: all 0.2s;

    &:focus {
        background: rgba(255, 255, 255, 0.9);
        border-color: #9c4dcc;
        box-shadow: 0 0 8px rgba(156, 77, 204, 0.1);
    }

    &::placeholder {
        color: #aaa;
    }
`;

const SearchSection = styled.div`
    flex: 2;
    display: flex;
    justify-content: center;
    padding: 0 15px;
`;

const LeftSection = styled.div`
    display: flex;
    align-items: center;
    gap: 15px;
`;

const RightSection = styled.div`
    display: flex;
    justify-content: flex-end;
`;

const LogoLink = styled(Link)`
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 5px;
    .emoji { font-size: 1.5rem; }
    .text { 
        font-weight: 900; 
        color: #9c4dcc; 
        font-size: 1.2rem;
        letter-spacing: -1px;
    }
`;

const BackLink = styled(Link)`
    text-decoration: none;
    font-size: 1.5rem;
    color: #333;
    font-weight: bold;
    transition: color 0.2s;
    &:hover{ color: #9c4dcc; }
`;

const StyledLink = styled(Link)`
    text-decoration: none;
    background: linear-gradient(135deg, #ae63e4 0%, #9c4dcc 100%);
    color: white;
    padding: 8px 20px;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: bold;
    box-shadow: 0 4px 15px rgba(156, 77, 204, 0.3);
    transition: all 0.3s ease;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(156, 77, 204, 0.4);
    }
`;

export default Navigation;