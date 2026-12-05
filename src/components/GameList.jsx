import React, { useState } from 'react'
import "./GameList.css"
import GameItem from './GameItem'
import Button from './Button'
import { useNavigate } from 'react-router-dom'

const GameList = ({data}) => {

    const nav = useNavigate()
    const [sortType, setSortType] = useState('latest')

    const onChangeSortType=(e)=>{
        setSortType(e.target.value)
    }

    const getSortedData=()=>{
        return data.toSorted((a,b)=>{
            if(sortType=='oldest'){
                return Number(a.createdDate) - Number(b.createdDate)
            }else{
                return Number(b.createdDate) - Number(a.createdDate)
            }
        })
    }

    const sortData = getSortedData()

    return (
        <div className='GameList'>
        <div className="menu-bar">
            <select value={sortType} onChange={onChangeSortType}>
                <option value="latest">최신순</option>
                <option value="oldest">오래된순</option>
            </select>
            <Button text={"새 기록 쓰기"} type={"POSITIVE"} onClick={()=>nav('/new')}/>
        </div>
        <div className="list-wrapper">
            {sortData.map((item)=>(
                <GameItem key={item.id} {...item}/>

            ))}
        </div>
        </div>
    )
}

export default GameList