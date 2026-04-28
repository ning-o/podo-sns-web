import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { fetchPosts, deletePost } from './api/podoApi';

import Posts from './components/Posts';
import MainLayout from './components/MainLayout';
import PostForm from './components/PostForm';
import Navigation from './components/Navigation';
import EditPost from './components/EditPost';
import './App.css'

function App() {
  const [podoData, setPodoData] = useState([]); // PHP 서버에서 받아올 데이터를 저장하는 상태 변수
  const [loading, setLoading]= useState(false); // 통신 중임을 표시하는 로딩 상태

  const [searchTerm, setSearchTerm] = useState(""); // 검색어 상태 변수


  // PHP API 서버에 데이터를 요청하는 함수
  const getPodoData = async() => {
      setLoading(true);
      try {
          const data = await fetchPosts();
          // 데이터가 배열로 올 때만 저장, 아니면 빈 배열로 초기화하여 map 에러 방지
          if (Array.isArray(data)) {
              setPodoData(data);
          } else if (data.error) {
              console.error("서버 에러:", data.error);
              setPodoData([]);
          }
      } catch(error) {
          console.error("통신 실패:", error);
          setPodoData([]);
      } finally {
          setLoading(false);
      }
  };

  // 게시글 삭제 실행 함수
  const handleDelete = async (id) =>{
    const password = prompt('삭제를 위해 비밀번호를 입력하십시오');
    if (!password) return;

    try {
      const result = await deletePost(id, password);

      if (result.success){
        alert('성공적으로 삭제되었습니다.');
        await getPodoData();
      }else{
        alert(result.message);
      }
    }catch(error){
      alert('삭제 중 서버 오류 발생');
    }
  };
  
  useEffect(()=>{
    getPodoData();
  },[]);

  // 실시간 필터링 로직 ID/제목/내용 통합 검색
  const filteredData = podoData.filter(post => {
    const search = searchTerm.toLowerCase();
    return (
      post.user_id?.toLowerCase().includes(search) ||
      post.title?.toLowerCase().includes(search) ||
      post.content?.toLowerCase().includes(search)
    );
  });

return (
    <Router basename='/podo_sns'>
      <MainLayout>
        <Navigation searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <Routes>
          <Route path='/' element={ /* 메인홈 */
            loading ? (
              <p>로딩 중...</p>
            ) : (
              <div className='post-list'>
                {Array.isArray(filteredData) && filteredData.map((post, index) => (
                  <Posts 
                    key={post.id} 
                    post={post} 
                    index={index} // 지그재그 배치를 위해 index 전달 필수!
                    onDelete={handleDelete} 
                  />
                ))}
              </div>
            )
          } />

          <Route path='/write' element={
            <PostForm onUploadSuccess={getPodoData} />
          } />

          <Route path='/edit/:id' element={<EditPost onUploadSuccess={getPodoData} />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
