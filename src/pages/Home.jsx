import React, { useState, useContext } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import GameList from '../components/GameList'
import { GameStateContext } from '../App'

const Home = () => {

    const [pivotDate, setPivotDate]=useState(new Date())
    const data = useContext(GameStateContext)

    const onIncreamentMonth=()=>{
        setPivotDate(
            new Date(pivotDate.getFullYear(), pivotDate.getMonth()+1)
        )
    }
    const onDecreamentMonth=()=>{
        setPivotDate(
            new Date(pivotDate.getFullYear(), pivotDate.getMonth()-1)
        )
    }

    const getMonthlyData=(pivotDate, data)=>{
        const beginTime=new Date(
            pivotDate.getFullYear(),
            pivotDate.getMonth(),
            1,0,0,0
        )
        const endTime=new Date(
            pivotDate.getFullYear(),
            pivotDate.getMonth()+1,
            0,23,59,59
        )
        return data.filter(
            (item)=>beginTime <= item.createdDate && item.createdDate <= endTime
        )
    }

    const monthlyData = getMonthlyData(pivotDate, data)

    return (
        <div>
            <Header
                leftChild={<Button text="<" onClick={onDecreamentMonth}/>}
                title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth()+1}월`}
                rightChild={<Button text=">" onClick={onIncreamentMonth}/>}
            />

            <GameList data={monthlyData}/>
        </div>
    )
}

export default Home