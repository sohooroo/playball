
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Game from './pages/Game'
import Edit from './pages/Edit'
import Home from './pages/Home'
import New from './pages/New'
import Notfound from './pages/Notfound'
import ThemeToggle from './components/ThemeToggle'
import { createContext, useEffect, useReducer, useRef, useState } from 'react'

// GameStateContext -> 경기 기록 상태를 저장
export const GameStateContext=createContext()
export const GameDispatchContext=createContext()
export const ThemeContext=createContext()


const mockData = [
  {
    id:1,
    createdDate:new Date("2026-10-20").getTime(),
    resultId:1,
    content:'준플 3차전으로 잘 마무리 했다. 김도영 145m 만루홈런 침.. 진짜 말도 안된다. 시라카와도 너무 잘해줬고 타격도 엄청났다! 무려 13점을 냈어'
  },
  {
    id:2,
    createdDate:new Date("2026-12-02").getTime(),
    resultId:4,
    content:'마르디 메크르디 프로야구대상 김도영 대상!'
  },
  {
    id:3,
    createdDate:new Date("2026-11-01").getTime(),
    resultId:2,
    content:'플레이오프 5차전 졌지만 너무 잘 싸웠다'
  },
  {
    id:4,
    createdDate:new Date("2026-12-07").getTime(),
    resultId:4,
    content:'일구상 시상식'
  }
]

const STORAGE_KEY = 'playball-game-2'

const reducer = (state, action)=>{
  let nextState;
  switch (action.type){
    case "INIT":
      return action.data
    case "CREATE":
      nextState = [action.data, ...state]
      break;
    case "UPDATE":
      nextState = state.map((item)=>
        String(item.id)===String(action.data.id)?
        action.data : item
      )
      break;
    case "DELETE":
      nextState = state.filter(
        (item)=>String(item.id)!==String(action.id)
      )
      break;
    default: return state
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState))
  return nextState
}

function App() {
  const [theme, setTheme] = useState(()=>{
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
  })

  const [data, dispatch] = useReducer(reducer, [])
  const idRef = useRef(1)

  const [isDataLoaded, setIsDataLoaded]=useState(false)

  useEffect(()=>{
    document.documentElement.classList.toggle('dark', theme==='dark')
    localStorage.setItem('theme', theme)
  },[theme])

  const toggleTheme =()=>{
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  useEffect(()=>{
    const storedData = localStorage.getItem(STORAGE_KEY)

    // 처음 실행(저장된 값 없음): mockData를 기본 데이터로 저장
    if (storedData === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData))
      idRef.current = mockData.length + 1
      dispatch({ type:"INIT", data:mockData })
      setIsDataLoaded(true)
      return
    }

    let parsedData
    try {
      parsedData = JSON.parse(storedData)
    } catch {
      parsedData = null
    }

    // 값이 깨져 있거나 배열이 아니면 빈 배열로 초기화
    if (!Array.isArray(parsedData)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]))
      setIsDataLoaded(true)
      return
    }

    let maxId = 0
    parsedData.forEach((item)=>{
      if (Number(item.id) > maxId) {
        maxId = Number(item.id)
      }
    })
    idRef.current = maxId + 1

    dispatch({ type:"INIT", data:parsedData })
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
    <ThemeContext.Provider value={{theme, toggleTheme}}>
      <ThemeToggle/>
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
    </ThemeContext.Provider>
  )
}

export default App
