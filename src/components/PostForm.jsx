/**
 * @description 새로운 게시글 작성을 위한 폼 컴포넌트
 * - 사용자 ID, 제목, 내용, 비밀번호, 이미지 URL 입력 관리
 * - 입력 데이터 유효성 검사 및 API 서버(PHP) 전송 처리
 * - 등록 성공 시 게시글 목록 갱신 및 홈으로 이동
 */

import { useState } from "react";
import styled from "styled-components";
import { createPost } from "../api/podoApi";
import { useNavigate } from "react-router-dom";

const PostForm = ({onUploadSuccess})=>{

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        user_id: '',
        title: '',
        content: '',
        password: '',
        image_url: ''
    });

    const handleChange = (e) =>{
        const {name, value} = e.target;
        setFormData({...formData, [name]: value});
    };

    const handleSubmit = async (e) =>{
        e.preventDefault();

        if(!formData.user_id || !formData.password) {
            alert("사용자 ID와 비밀번호는 필수 입력 사항입니다.");
            return;
        };

        try{
            const result = await createPost(formData);
            if(result.success){
                alert('게시글 등록 완료!');
                setFormData({user_id:'', title:'',content:'',password:'',image_url:''}); //입력창 초기화
                onUploadSuccess();

                navigate('/');
            }else{
                alert("등록 실패: "+result.message);
            }
        }catch(error){
            alert("서버 통신 중 error");
        }
    };

    return (
        <FormContainer onSubmit={handleSubmit}>
            <div className="input-group">
                <Input type="text" name="user_id" placeholder="사용자 ID" value={formData.user_id} onChange={handleChange} />
                <Input type="password" name="password" placeholder="비밀번호" value={formData.password} onChange={handleChange} />
            </div>
            <Input type="text" name="title" placeholder="제목을 입력하세요" value={formData.title} onChange={handleChange}/>
            <TextArea name="content" value={formData.content} onChange={handleChange} />
            <Input type="text" name="image_url" placeholder="이미지 URL(선택)" value={formData.image_url} onChange={handleChange} />
            <SubmitButton type="submit">저장</SubmitButton>
        </FormContainer>
    );
};
const FormContainer = styled.form`
    background-color: white;
    padding: 25px;
    border-radius: 40px;
    box-shadow: 0 10px 20px rgba(0,0,0,0.05);
    margin-bottom: 40px;
    display: flex;
    flex-direction: column;
    gap: 15px;

    .input-group{
        display: flex;
        gap: 10px;
    }
`;

const Input = styled.input`
    padding: 12px 20px;
    border: 1px solid #eee;
    border-radius: 20px;
    outline: none;
    font-size: 1rem;
    &:focus {border-color: #9c4dcc;}
`;

const TextArea = styled.textarea`
    padding: 12px 20px;
    border: 1px solid #eee;
    border-radius: 20px;
    outline: none;
    font-size: 1rem;
    min-height: 100px;
    resize: none;
    &:focus { border-color: #7b39a3; }
`;

const SubmitButton = styled.button`
    padding: 12px;
    background-color: #9c4dcc;
    color: white;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    font-weight: bold;
    transition: background 0.3s;
    &:hover { background-color: #7b39a3; }
`;

export default PostForm;