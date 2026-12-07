import React, { useContext } from 'react'
import Button from './Button'
import { ThemeContext } from '../App'

const ThemeToggle = () => {

    const { theme, toggleTheme } = useContext(ThemeContext)

    return (
        <div>
            <Button
                text={theme==='dark'?'⚪':'⚫'}
                onClick={toggleTheme}
            />
        </div>
    )
}

export default ThemeToggle
