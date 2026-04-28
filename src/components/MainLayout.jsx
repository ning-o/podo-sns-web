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