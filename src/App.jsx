
import './App.css'
import { Routes, Route} from 'react-router-dom'
import Game from './pages/Game'
import Edit from './pages/Edit'
import Home from './pages/Home'
import New from './pages/New'
import Notfound from './pages/Notfound'
import Header from './components/Header'
import Button from './components/Button'
import { createContext, useEffect, useReducer, useRef, useState } from 'react'

// GameStateContext -> 경기 기록 상태를 저장
export const GameStateContext=createContext()
export const GameDispatchContext=createContext()


const mockData = [
  {
    id:1,
    createdDate:new Date("2026-10-20").getTime(),
    resultId:1,
    content:'준플 3차전으로 잘 마무리 했다. 김도영 145m 만루홈런 침.. 진짜 말도 안된다. 시라카와도 너무 잘해줬고 타격도 엄청났다! 무려 13점을 냈어'
  },
  {
    id:2,
    createdDate:new Date("2026-12-01").getTime(),
    resultId:4,
    content:'골든글러브 시상식 보고 정리'
  },
  {
    id:3,
    createdDate:new Date("2026-11-01").getTime(),
    resultId:2,
    content:'플레이오프 5차전 졌지만 너무 잘 싸웠다'
  },
  {
    id:4,
    createdDate:new Date("2026-11-05").getTime(),
    resultId:3,
    content:'연장 12회 끝에 무승부'
  }
]

const reducer = (state, action)=>{
  switch (action.type){
    case "INIT":
      return action.data
    case "CREATE":
      return [action.data, ...state]
    case "UPDATE":
      return state.map((item)=>
        String(item.id)==String(action.data.id)?
        action.data : item
      )
    case "DELETE":
      return state.filter(
        (item)=>String(item.id)!==String(action.id)
      )
    default: return state
  }
}

function App() {
  const [data, dispatch] = useReducer(reducer, mockData)
  const idRef = useRef(5)

  const [isDataLoaded, setIsDataLoaded]=useState(false)

  useEffect(()=>{
    dispatch({
      type:"INIT",
      data:mockData
    })
    setIsDataLoaded(true)
  },[])

  const onCreate =(createdDate, resultId, content)=>{
    dispatch({
      type:'CREATE',
      data:{
        id:idRef.current++,
        createdDate,
        resultId,
        content
      }
    })
  }

  const onUpdate=(id, createdDate, resultId, content)=>{
    dispatch({
      type:"UPDATE",
      data:{
        id,
        createdDate,
        resultId,
        content
      }
    })
  }

  const onDelete=(id)=>{
    dispatch ({
      type:"DELETE",
      id
    })
  }

  if(!isDataLoaded){
    return <div>데이터를 불러오는 중입니다.</div>
  }

  return (
    <GameStateContext.Provider value={data}>
      <GameDispatchContext.Provider value={{onCreate, onUpdate, onDelete}}>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/new' element={<New/>}/>
          <Route path='/edit/:id' element={<Edit/>}/>
          <Route path='/game/:id' element={<Game/>}/>
          <Route path='*' element={<Notfound/>}/>
        </Routes>
      </GameDispatchContext.Provider>
    </GameStateContext.Provider>
  )
}

export default App
