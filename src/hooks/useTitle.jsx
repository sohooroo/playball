import { useEffect } from 'react'

const useTitle = (title) => {
    useEffect(()=>{
        const $title = document.getElementsByTagName("title")[0]
        if ($title) {
            $title.innerHTML = title
        }
    },[title])
}

export default useTitle
