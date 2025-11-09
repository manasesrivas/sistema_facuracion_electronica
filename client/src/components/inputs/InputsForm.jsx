import styled from "styled-components"

export const InputForm = ({ name, type, text, register, placeholder="" }) =>{


    return (
        <StyleFormInput>
            <label htmlFor={ name }> { text } </label>
            <input type={ type } id={ name } placeholder={placeholder} {...register(name, {required: true})}/>
        </StyleFormInput>
    )

}

export const InputFormNumber = ({ name, text, register, placeholder="" }) =>{
    return (
        <StyleFormInput>
            <label htmlFor={ name }> { text } </label>
            <input type='number' id={ name } placeholder={placeholder} {...register(name, {required: true})}/>
        </StyleFormInput>
    )
}
  
export const InputFormDate = ({ name, text, register })=>{
    return(
        <StyleFormInput>
            <label htmlFor={ name }> { text } </label>
            <input type='date' id={ name } {...register(name, {required: true})}/>
        </StyleFormInput>
    )
}

// componentes para select para formulario en donde tenga campo name
export const SelectForm = ({ name, text, register, options }) => {
    return (
        <StyleFormInput>
            <label htmlFor={ name }> { text } </label>
            <select id={ name } {...register(name, {required: true})}>
                {
                    options.map( ( option ) => (
                        <option key={ option.id } value={ option.id }>{ option.name }</option>
                    ))
                }
            </select>
        </StyleFormInput>
    )
}


export const TextareaForm = ({ name, text, register }) => {
    return (
        <StyleFormInput >
            <label htmlFor={ name }> { text } </label>
            <textarea name={name} id={name} {...register(name, {required: true})}></textarea>
        </StyleFormInput>
    )
}


export const StyleFormInput = styled.div`
    margin: 20px 5px;

    & label{
        display: block;
        font-size: 0.8rem;
    }
    & input, & select, & textarea{
        border-radius: 5px;
        background:none;
        padding: 5px 10px;
        border: 1px solid #c8b4fe;    
        width: 100%;
        font-size: 1em;
        margin: 5px 0;
        resize: none;
        &:focus{
            outline: 3px solid #935af8;
            /* outline-offset: 1px; */
        }
    }
`


