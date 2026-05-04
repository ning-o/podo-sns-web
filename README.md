# Podo SNS (프론트엔드)
> **데이터의 흐름을 직접 연결해 본 미니 SNS 프로젝트**

사용자 간의 자유로운 게시글 작성과 소통을 위한 미니 SNS 플랫폼입니다. 
단순히 화면을 그리는 것을 넘어, 프론트엔드와 백엔드가 API를 통해 어떻게 데이터를 주고받는지 직접 구현하며 웹 서비스의 전체적인 동작 방식을 이해하는 데 집중했습니다.

## Live Demo
- URL: https://mbca2025yjh.dothome.co.kr/podo_sns
- 사용 방법: 글 작성 시 원하는 ID와 비밀번호를 입력하십시오. 해당 정보로 본인의 글을 수정하거나 삭제할 수 있습니다

## 주요 기능 및 경험
- **프론트엔드-백엔드 연동:** React와 PHP를 분리해서 개발하고, 클라이언트의 요청이 서버에 도달해 데이터를 받아오는 전체 과정을 구현했습니다.
- **REST API 통신:** Axios를 사용해 게시글과 댓글 데이터를 비동기로 불러오고, 사용자의 입력(CRUD)을 서버에 전달해 화면에 즉시 반영했습니다.
- **상태 관리:** React의 useState와 useEffect를 활용해 데이터를 효율적으로 화면에 렌더링했습니다.

## 기술 스택
- **프론트엔드:** React (Vite)
- **스타일링:** Styled-components
- **통신 라이브러리:** Axios
- **개발 환경(로컬):** XAMPP (Apache)
- **운영 환경(배포):** Dothome Hosting
- **배포 도구:** FileZilla

## 연결된 백엔드
- https://github.com/ning-o/podo-sns-backend

### 실제 사용 모습 (메인 홈)
<img width="442" height="790" alt="포도SNS_메인 홈" src="https://github.com/user-attachments/assets/74cec8ea-5ef5-47d5-b0d8-4ae5081e9731" />
