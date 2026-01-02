const defaultStyle = 'w-full h-9 py-1 px-2 rounded-[4px] border border-[#E9E9E9] bg-[#F9F9FF] '
const defaultTextAreaStyle =
  'w-full h-auto py-1 px-2 rounded-[4px] border border-[#E9E9E9] bg-[#F9F9FF] '

export const TextInput = props => {
  const { onChange } = props
  return (
    <>
      <div className={`flex flex-col ${props.wrapper}`}>
        <label
          htmlFor={props.id}
          className={`flex flex-row gap-1 items-end whitespace-nowrap ${props.labelStyle}`}
        >
          {props.title}{' '}
          <p className="lowercase font-normal text-xs text-primary-gray">{props.subTitle}</p>
        </label>
        <input
          required={props.required ?? false}
          type={props.type ? props.type : 'text'}
          name={props.name}
          id={props.id}
          value={props.value}
          onChange={onChange}
          className={defaultStyle + props.inputStyle}
          placeholder={props.placeholder ? props.placeholder : ''}
        />
        {props.error && <p className="text-sm text-red-500">{props.error}</p>}
      </div>
    </>
  )
}

export const DateInput = props => {
  return (
    <>
      <div className={`flex flex-col ${props.wrapper}`}>
        <label htmlFor={props.id} className={props.labelStyle}>
          {props.title}
        </label>
        <input
          required={props.required ?? false}
          type="date"
          name={props.name}
          id={props.id}
          className={defaultStyle + props.inputStyle}
          placeholder={props.placeholder ? props.placeholder : ''}
        />
      </div>
    </>
  )
}

export const EmailInput = props => {
  const { onChange } = props
  return (
    <>
      <div className={`flex flex-col ${props.wrapper}`}>
        <label htmlFor={props.id} className={props.labelStyle}>
          {props.title}
        </label>
        <input
          required={props.required ?? false}
          type="email"
          name={props.name}
          id={props.id}
          value={props.value}
          onChange={onChange}
          className={defaultStyle + props.inputStyle}
          placeholder={props.placeholder ? props.placeholder : ''}
        />
        {props.error && <p className="text-sm text-red-500">{props.error}</p>}
      </div>
    </>
  )
}

export const TextAreaInput = props => {
  const { onChange } = props
  return (
    <>
      <div className={`flex flex-col ${props.wrapper}`}>
        <label htmlFor={props.id} className={props.labelStyle}>
          {props.title}
        </label>
        <textarea
          required={props.required ?? false}
          name={props.name}
          rows={props.rows}
          cols={props.cols}
          id={props.id}
          value={props.value}
          onChange={onChange}
          className={defaultTextAreaStyle + props.inputStyle}
          placeholder={props.placeholder ? props.placeholder : ''}
        />
      </div>
    </>
  )
}
