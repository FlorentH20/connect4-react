import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ThemeColor = 'blue' | 'red' | 'green' | 'purple' | 'amber' | 'slate'

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
    children: ReactNode
    variant?: ButtonVariant
    theme?: ThemeColor
    fullWidth?: boolean
}

function getThemeClasses(theme: ThemeColor, variant: ButtonVariant): string {
    const baseClasses = 'text-base font-medium cursor-pointer'

    if (variant === 'ghost') {
        switch (theme) {
            case 'blue':
                return `bg-transparent hover:bg-blue-800/20 border border-transparent text-blue-400 ${baseClasses}`
            case 'red':
                return `bg-transparent hover:bg-red-800/20 border border-transparent text-red-400 ${baseClasses}`
            case 'green':
                return `bg-transparent hover:bg-green-800/20 border border-transparent text-green-400 ${baseClasses}`
            case 'purple':
                return `bg-transparent hover:bg-purple-800/20 border border-transparent text-purple-400 ${baseClasses}`
            case 'amber':
                return `bg-transparent hover:bg-amber-800/40 border border-transparent text-amber-400 ${baseClasses}`
            case 'slate':
                return `bg-transparent hover:bg-slate-800/20 border border-transparent text-slate-400 ${baseClasses}`
        }
    }

    if (variant === 'primary') {
        switch (theme) {
            case 'blue':
                return `bg-blue-600 hover:bg-blue-700 border border-transparent text-white ${baseClasses}`
            case 'red':
                return `bg-red-600 hover:bg-red-700 border border-transparent text-white ${baseClasses}`
            case 'green':
                return `bg-green-600 hover:bg-green-700 border border-transparent text-white ${baseClasses}`
            case 'purple':
                return `bg-purple-600 hover:bg-purple-700 border border-transparent text-white ${baseClasses}`
            case 'amber':
                return `bg-amber-600 hover:bg-amber-700 border border-transparent text-white ${baseClasses}`
            case 'slate':
                return `bg-slate-600 hover:bg-slate-700 border border-transparent text-white ${baseClasses}`
        }
    }

    if (variant === 'secondary') {
        switch (theme) {
            case 'blue':
                return `bg-blue-100 hover:bg-blue-200 border border-blue-300 text-blue-800 ${baseClasses}`
            case 'red':
                return `bg-red-100 hover:bg-red-200 border border-red-300 text-red-800 ${baseClasses}`
            case 'green':
                return `bg-green-100 hover:bg-green-200 border border-green-300 text-green-800 ${baseClasses}`
            case 'purple':
                return `bg-purple-100 hover:bg-purple-200 border border-purple-300 text-purple-800 ${baseClasses}`
            case 'amber':
                return `bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-800 ${baseClasses}`
            case 'slate':
                return `bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 ${baseClasses}`
        }
    }

    return `bg-slate-800 hover:border-amber-400 border border-transparent text-white ${baseClasses}`
}

function variantClasses(variant: ButtonVariant): string {
    switch (variant) {
        case 'primary':
            return 'bg-slate-800 hover:border-amber-400 border border-transparent text-base font-medium cursor-pointer'
        case 'secondary':
            return 'bg-slate-700 hover:bg-slate-600 border border-slate-600 text-base font-medium cursor-pointer'
        case 'ghost':
            return 'bg-transparent hover:bg-blue-800/80 border border-transparent cursor-pointer text-blue-400'
    }
}

export function Button({ children, variant = 'primary', theme, fullWidth = false, ...rest }: ButtonProps) {
    const widthClass = fullWidth ? 'w-full' : ''
    const classes = theme ? getThemeClasses(theme, variant) : variantClasses(variant)

    return (
        <button
            {...rest}
            className={`rounded-lg px-4 py-2 ${widthClass} ${classes}`}
        >
            {children}
        </button>
    )
}

export default Button


