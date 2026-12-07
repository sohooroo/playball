import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'
import Viewer from '../components/Viewer'
import useGame from '../hooks/useGame'
import {getStringDate} from '../util/getStringDate'
import useTitle from '../hooks/useTitle'


const Game = () => {
    const {id} = useParams()
    const nav = useNavigate()
    const curGameItem = useGame(id)

    useTitle(`${id}번 기록 상세 보기`)

    if(!curGameItem){
        return <div>불러오는 중....</div>
    }
    const {createdDate,resultId,content}= curGameItem
    const title = getStringDate(new Date(createdDate))

    return (
    <div>
        <Header 
        leftChild={<Button text={"< 뒤로가기"}  onClick={()=>nav(-1)}/>}
        rightChild={<Button text={"수정하기"}
        type="POSITIVE"
        onClick={()=>nav(`/edit/${id}`)}/>}
        title={title}
        />
        <Viewer resultId={resultId} content={content}/>
        </div>
    )
}

export default Game