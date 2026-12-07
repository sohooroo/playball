import React, { useContext } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import Editor from '../components/Editor'
import { useNavigate } from 'react-router-dom'
import { GameDispatchContext } from '../App'
import useTitle from '../hooks/useTitle'

const New = () => {

    const nav = useNavigate()
    const {onCreate} = useContext(GameDispatchContext)

    useTitle('새 기록 쓰기')

    const onSubmit=(input)=>{
        onCreate(
            input.createdDate.getTime(),
            input.resultId,
            input.content
        )
        nav('/', {replace:true})
    }

    return (
        <div>
            <Header title="새 기록 쓰기"
            leftChild={<Button
                onClick={()=>nav(-1)}
                text="< 뒤로가기"/>}/>
            <Editor onSubmit={onSubmit}/>
        </div>
    )
}

export default New