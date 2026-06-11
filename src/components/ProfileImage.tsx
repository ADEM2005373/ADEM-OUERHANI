import React, { useState } from 'react'

export default function ProfileImage({ src, name, size = 80 }: { src: string, name: string, size?: number }){
  const [broken, setBroken] = useState(false)
  const initials = (name || '').split(' ').map(s => s[0] || '').slice(0,2).join('').toUpperCase()

  if(!src || broken){
    return (
      <div style={{width:size,height:size,borderRadius:9999,display:'flex',alignItems:'center',justifyContent:'center',background:'#0b1220',border:'4px solid rgba(15,23,42,1)'}}>
        <span style={{color:'#fff',fontWeight:700}}>{initials || 'AO'}</span>
      </div>
    )
  }

  return (
    <img src={src} alt={name} onError={() => setBroken(true)} style={{width:size,height:size,borderRadius:'9999px',objectFit:'cover',border:'4px solid rgba(15,23,42,1)'}} />
  )
}
