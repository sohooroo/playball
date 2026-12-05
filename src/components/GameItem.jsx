import React from 'react'
import './GameItem.css'
import { getResultImage } from './../util/getResultImage'
import Button from './Button'
import { useNavigate } from 'react-router-dom'

const GameItem = ({id, resultId, createdDate, content}) => {

    const nav = useNavigate()

    return (
        <div className='GameItem'>
            <div className={`img-section bg-${resultId}`}
            onClick={()=>nav(`/game/${id}`)}
            >
                <img src={getResultImage(resultId)} alt="result icon" />
            </div>
            <div className="info-section"
            onClick={()=>nav(`/game/${id}`)}
            >
                <div className="created-date">{new Date(createdDate).toLocaleDateString()}</div>
                <div className="content">{content}</div>
            </div>
            <div className="button-section">
                <Button text="수정하기"
                    onClick={()=>nav(`/edit/${id}`)}
                />
            </div>
        </div>
    )
}

export default GameItem