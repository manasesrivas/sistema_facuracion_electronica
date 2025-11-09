import styled from "styled-components"
import { InputForm } from "../../components/inputs/InputsForm"
import { useForm, provinces, municipalities, SelectForm, TextareaForm, addClient, useNavigate, useParams, getClient, updateClient } from '../../index'
import { useEffect, useState } from "react";
import { tipoDocumentoIdentificacion } from "../../resources/tipoDocumentoIdentificacion";

export const ClientFormPage = () => {
    const { register, handleSubmit, setValue  } = useForm();
    const [ data, setData ] = useState("")

    const params = useParams()
    
    const navigate = useNavigate()

    const onSubmit = handleSubmit( async(data) => {
        const formData = new FormData();
        console.log(data.tipo_documento_idenficicador_id)
        formData.append('tipo_documento_idenficicador_id', data.tipo_documento_idenficicador_id)
        formData.append('business_activity', data.business_activity)
        formData.append('address_complement', data.complement)
        formData.append('dui', data.dui)
        formData.append('email', data.email)
        formData.append('municipality_id', municipalities[data.municipality_id])
        formData.append('name', data.name)
        formData.append('nit', data.nit)
        formData.append('nrc', data.nrc)
        formData.append('phoneNumber', data.phoneNumber)
        formData.append('province_id', provinces[data.province_id])
        for (const [key, value] of formData.entries()) {
  console.log(`${key}: ${value}`);
}
        if(params.id){
            await updateClient(params.id, formData)
        }
        else await addClient(formData)
        navigate('/clients')


    })


    useEffect(() => {
        const fecthData = async() => {
            if(params.id){
                const res = await getClient(params.id)
                setData(res.data.name)
                setValue('tipo_documento_idenficicador_id', res.data.tipo_documento_idenficicador_id)
                setValue('nit', res.data.nit)
                setValue('name', res.data.name)
                setValue('nrc', res.data.nrc)
                setValue('dui', res.data.dui)
                setValue('province_id', Object.keys(provinces).find(k => provinces[k] == res.data.province_id))
                setValue('complement', res.data.address_complement)
                setValue('municipality_id', Object.keys(municipalities).find(k => municipalities[k] == res.data.municipality_id))
                setValue('phoneNumber', res.data.phoneNumber)
                setValue('email', res.data.email)
                setValue('business_activity', res.data.business_activity)
            }
        }
        fecthData();
    }, [])


    
    return (
        <>
            <div>
                <h2>Cliente { data }</h2>
            </div>
            <FormStyle onSubmit={ onSubmit }>
                <SelectForm  name='tipo_documento_idenficicador_id' text='Tipo Documento de identificacion' register={register} options={
                    tipoDocumentoIdentificacion
                } />
                
                <InputForm name='nit' type='text' text="NIT" register={register}/> 
                <InputForm name='name' type='text' text="Nombre, denominacion o razón social del contribuyente" register={register}/> 
                <InputForm name='nrc' type='text' text="NRC" register={register}/> 
                <InputForm name='dui' type='text' text="DUI" register={register}/> 

                <InputDataList>
                    <label htmlFor="province">Departamento</label>
                    <input type="text" list="provinces" {...register('province_id', {required: true})}/>
                </InputDataList>
                <datalist id='provinces'>
                    {
                        Object.keys(provinces).map(
                            (province)=>(
                                <option key={province} value={province}/>
                            )
                        )
                    }
                </datalist>
                
                <TextareaForm name='complement' text='Dirección complemento' register={register} />

                <datalist id='districts'>
                </datalist>

                <InputDataList>
                    <label htmlFor="municipality">Municipio</label>
                    <input type="text" list="municipalities" {...register('municipality_id', {required: true})}/>
                </InputDataList>
                <datalist id='municipalities'>
                    {
                        Object.keys(municipalities).map(
                            (municipality)=>(
                                <option key={municipality} value={municipality}/>
                            )
                        )
                    }
                </datalist>

                <InputForm name='phoneNumber' type='number' text="Numero de telefono" register={register}/> 

                <InputForm name='email' type='email' text="Correo electrónico" register={register}/> 

                <InputDataList>
                    <label htmlFor="business_activity">Giro</label>
                    <input type="text" list="business_activities" {...register('business_activity', {required: true})}/>
                </InputDataList>

                <button className="button__add">Guardar</button>
            </FormStyle>
        </>
    )
}


{/* <InputDataList>
    <label htmlFor="">data set</label>
    <input type="text" />
    <div className="datagrid">
        <p data-id>Enrrique iglesias</p>
        <p data-id>Manases Nehemias Rivas Lopez</p>
    </div>
</InputDataList> */}
const InputDataList = styled.div`

    margin: 20px 5px;

    & label{
        display: block;
        font-size: 0.8rem;
    }
    & input, & select{
        border-radius: 5px;
        background:none;
        padding: 5px 10px;
        border: 1px solid #c8b4fe;    
        width: 100%;
        font-size: 1em;
        margin: 5px 0;
        &:focus{
            outline: 3px solid #935af8;
            /* outline-offset: 1px; */
        }
}
`

const FormStyle = styled.form`
    width: 100%;
    background: #f6f3ff;
    border: 1px solid #c8b4fe;
    border-radius: 10px;
    padding: 20px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
    gap: 10px;

`