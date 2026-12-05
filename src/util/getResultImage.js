import result1 from './../assets/result1.png'
import result2 from './../assets/result2.png'
import result3 from './../assets/result3.png'
import result4 from './../assets/result4.png'

export function getResultImage(resultId){
    switch(resultId){
        case 1: return result1;
        case 2: return result2;
        case 3: return result3;
        case 4: return result4;
        default:return null
    }

}
