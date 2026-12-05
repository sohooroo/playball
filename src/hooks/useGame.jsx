import React,{useContext,useState,useEffect} from 'react'
import { GameStateContext } from '../App'
import { useNavigate } from 'react-router-dom'

const useGame = (id) => {
    
    const [curGameItem, setCurGameItem] = useState(null)
    const data = useContext(GameStateContext)
    const nav = useNavigate()


    useEffect(() => {
        const currentGameItem = data.find(
            (item) => String(item.id) == String(id)
        )
        if (!currentGameItem) {
            window.alert('존재하지 않는 기록입니다.')
            nav('/', { replace: true })
        }

        setCurGameItem(currentGameItem)
    }, [id, data, nav])
    return curGameItem
}

export default useGame