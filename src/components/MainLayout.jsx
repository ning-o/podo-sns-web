/**
 * @description 애플리케이션 공통 레이아웃 컴포넌트
 * - 전체 페이지의 일관된 배경색과 중앙 정렬 레이아웃 제공
 * - 미디어 쿼리를 활용한 반응형 최대 너비 및 여백 설정
 * - children 구조를 통해 다양한 페이지 콘텐츠를 감싸는 Wrapper 역할 수행
 */

import styled from "styled-components";

const MainLayout = ({children})=>{
    return (
        <LayoutWrapper> 
            <MainContent>
                {children}
            </MainContent>
        </LayoutWrapper>
    );
};

const LayoutWrapper = styled.div`
    min-height: 100vh;
    background-color: #f8f9fa;
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const MainContent = styled.main`
    width: 100%;
    max-width: 800px;
    padding: 120px 20px 40px 20px;
    box-sizing: border-box;

    display: flex;
    flex-direction: column;

    @media (max-width: 768px) {
        padding: 90px 15px 30px 15px;
    }
`;

export default MainLayout;