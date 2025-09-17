import React from 'react'

type Props = {
  children: React.ReactNode
  href?: string
  onClick?: (e?: any) => void
  variant?: 'primary' | 'secondary'
}

export default function Button({ children, href, onClick, variant = 'primary' }: Props) {
  const base = 'px-6 py-3 rounded-full font-bold inline-block shadow-md'
  const style =
    variant === 'primary'
      ? 'bg-gradient-to-r from-primary-red to-[#e77aa0] text-black'
      : 'bg-transparent border border-white/10 text-white'
  if (href) {
    return (
      <a className={`${base} ${style}`} href={href}>
        {children}
      </a>
    )
  }
  return (
    <button className={`${base} ${style}`} onClick={onClick}>
      {children}
    </button>
  )
}

