import React from 'react'
import './Viewer.css'
import { resultList } from '../util/constants'
import { getResultImage } from '../util/getResultImage'


const Viewer = ({ resultId, content }) => {

    const resultItem = resultList.find(
        (item) => String(item.resultId) == String(resultId)
    )
    
    return (
        <div className='Viewer'>
            <section className="viewer-img-section">
                <h4>오늘의 결과</h4>
                <div className={`result-img-wrapper img-${resultId}`}>

                    <img src={getResultImage(resultId)} alt={resultItem.resultName} />
                <div>
                    {resultItem.resultName}
                </div>
                </div>
            </section>
            <section className="content-section">
                <h4>오늘의 기록</h4>
                <div className="content-wrapper">
                    {content}
                </div>
            </section>
        </div>
    )
}

export default Viewer