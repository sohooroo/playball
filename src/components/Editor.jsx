import React, { useEffect, useState } from 'react'
import './Editor.css'
import Button from './Button'
import ResultItem from './ResultItem'
import { useNavigate } from 'react-router-dom'
import { resultList } from '../util/constants'
import { getStringDate } from '../util/getStringDate'


const Editor = ({initData, onSubmit}) => {

    const nav = useNavigate()
    const [input, setInput] = useState({
        createdDate:new Date(),
        resultId:1,
        content:""
    })

    useEffect(()=>{
        if(initData){
            setInput({
                ...initData,
                createdDate:new Date(initData.createdDate)
            })
        }
    },[initData])

    const onChangeInput = (e) =>{
        let name=e.target.name;
        let value=e.target.value;

        if(name=='createdDate'){
            if(!value) return
            value=new Date(value)
        }

        setInput({
            ...input,
            [name]:value
        })
    }

    const onSubmitButtonClick=()=>{
        onSubmit(input)
    }

    return (
        <div className='Editor'>
            <section className="date-section">
                <h4>날짜</h4>
                <input type="date" name='createdDate'
                value={getStringDate(input.createdDate)}
                onChange={onChangeInput}/>
            </section>
            <section className="result-section">
                {resultList.map((item)=>(
                    <ResultItem
                    key={item.resultId} {...item}
                    isSelected={item.resultId==input.resultId}
                    onClick={()=>
                        onChangeInput({
                            target:{
                                name:'resultId',
                                value:item.resultId
                            }
                        })
                    }
                    />
                ))}
            </section>
            <section className="content-section">
                <h4>오늘의 기록</h4>
                <textarea name='content'
                value={input.content}
                onChange={onChangeInput}
                ></textarea>
            </section>
            <section className="button-section">
                <Button text="취소하기" onClick={()=>nav(-1)}/>
                <Button text="작성완료" type="POSITIVE" onClick={onSubmitButtonClick}/>
            </section>
        </div>
    )
}

export default Editor