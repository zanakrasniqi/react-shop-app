import React from 'react'

function Input({id, placeholder, value, onChange, type="text", label}) {
  return (
    <div className="flex flex-col gap-1">
      {label ?(<label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>) : null}
      <input
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        type={type}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 
        text-slate-900 outline-none focus:border-slate-900 "
      />
    </div>
  )
}

export default Input