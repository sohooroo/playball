import React, { useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'
import Editor from '../components/Editor'
import { GameDispatchContext} from '../App'
import useGame from '../hooks/useGame'
import useTitle from '../hooks/useTitle'

const Edit = () => {

    const {id} = useParams()
    const {onDelete, onUpdate} = useContext(GameDispatchContext)
    const nav = useNavigate()

    const curGameItem = useGame(id)

    useTitle(`${id}번 기록 수정하기`)
    
    const onClickDelete=()=>{
        if(window.confirm('기록을 정말 삭제할까요?')){
            onDelete(id)
            nav('/', {replace: true})
        }
    }
    
    const onSubmit=(input)=>{
        if(window.confirm('기록을 정말 수정할까요?')){
            onUpdate(
                Number(id),
                input.createdDate.getTime(),
                input.resultId,
                input.content
            )
            nav('/', {replace: true})
        }
    }

    return (
        <div>
            <Header title="수정하기" 
                leftChild={<Button 
                    onClick={()=>nav(-1)}
                    text="< 뒤로가기"/>}
                rightChild={<Button 
                    onClick={onClickDelete}
                    text="삭제하기" type="NEGATIVE"/>}
                />
            <Editor initData={curGameItem} onSubmit={onSubmit}/>
        </div>
    )
}

export default Edit