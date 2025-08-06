import { useState } from 'react'

export function ThemeToggle() {
    const [theme, setTheme] = useState(false)

    return (
        <div>
            <p>Tema: {theme.toString()}</p>
            <input 
                type="checkbox" 
                checked={theme} 
                onChange={() => {
                // console.log(event.target.checked)
                // setTheme(!theme) // true
                // setTheme(!theme) // false
                // setTheme(!theme) // true
                // setTheme(!theme) // false
                // function callback
                // mais segurança de estado anterior ou atual
                setTheme((valorAnterior) => {
                    return !valorAnterior
                })
                // setTheme((valorAnterior) => {
                //     return !valorAnterior
                // })
            }} 
            />
        </div>
    )
}