import React from 'react'
import './ResultItem.css'
import { getResultImage } from '../util/getResultImage'

const ResultItem = ({resultId, resultName, isSelected, onClick}) => {

    return (
        <div
        onClick={onClick}
        className={`ResultItem ${isSelected? `item_on_${resultId}`:""}`}>
            <img src={getResultImage(resultId)} alt={resultName} />
            {/* <div>{resultName}</div> */}
        </div>
    )
}

export default ResultItem