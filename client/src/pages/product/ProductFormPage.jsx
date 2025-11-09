import { useEffect, useState } from "react"
import { getBrands, getCategory, InputForm, SelectForm,
  useForm, useNavigate, useParams, styled, 
  getProduct, deleteProduct, updateProduct, 
  addProduct,
  InputFormNumber,
  InputFormDate} from '../../index';

export const ProductFormPage = () => {
    const { register, handleSubmit, formState: { errors}, setValue, setError } = useForm({
    defaultValues: {
      date_added: new Date().toISOString().split("T")[0], // 👈 fecha actual
    },
  });
    const params = useParams();
    const navigate = useNavigate();

    const [ brands, setBrand ] = useState([]);
    const [ categories, setCategory ] = useState([]);

    const onSubmit = handleSubmit( async (data) => {
      if(params.id){
        updateProduct(params.id, data);
        navigate('/products');
      }else{
        addProduct(data);
        navigate('/products');
      }

    })


    useEffect(
        ()=>{

          async function fillSelects(){
            const resCategories = await getCategory();
            setCategory(resCategories.data)

            const resBrand = await getBrands()
            setBrand(resBrand.data)

          }
          
              async function fetchData(){



                const { data: {
                  name,
                  unit_measurement,
                  quantity,
                  price,
                  date_added,
                  stock,
                  expiry_date,
                  category_id,
                  brand_id
                }} = await getProduct(params.id);

                setValue('name', name)
                setValue('unit_measurement', unit_measurement)
                setValue('quantity', quantity)
                setValue('price', price)
                setValue('date_added', date_added)
                setValue('stock', stock)
                setValue('expiry_date', expiry_date)
                setValue('category_id', category_id)
                setValue('brand_id', brand_id)
              }
              fillSelects()
              if(params.id) fetchData();

              
            }, []
    )
    
    return (
        <div>
            <h3>detalles</h3>
            
            {
              false &&(
                <button onClick={ async () => {
                  const accepted = window.comfirm('seguro de eliminar este producto?');
                  if(accepted){
                    await deleteProduct();
                  }
                }}>Eliminar</button>
              )
            }
            <FormStyle  onSubmit={ onSubmit }>

              <InputForm name='name' type='text' text="Nombre" register={register}/>
              {
                errors.name && <span>Este campo es requerido</span>
              }
              <InputForm name='unit_measurement' type='text' text="Unidad de medida" register={register}/>
              <InputForm name='quantity' type='text' text='Cantidad' register={register} />
              <InputFormNumber name='price' type='number' text='Precio' register={register} placeholder="0.0" />
              {
                errors.price && <span>errors.message</span>
              }
              <InputFormDate name='date_added' type='date' text='Fecha agregado' register={register} />
              <InputForm name='expiry_date' type='date' text='Fecha de vencimiento' register={register} />
              <InputForm name='stock' type='text' text='Cantidad en stock' register={register} />

              <SelectForm name='category_id' text='Categoria' register={register} options={categories} />
              <SelectForm name='brand_id' text='Marca' register={register} options={brands} />

              <button>Guardar</button>
              
            </FormStyle>
        </div>
    )
}

const FormStyle = styled.form`
    width: 100%;
    background: #f6f3ff;
    border: 1px solid #c8b4fe;
    border-radius: 10px;
    padding: 20px;
      display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
    gap: 10px;
    /* margin: 10px; */
        & button{
        background: #935af8;
        font-size: 1em;
        color: white;
        cursor: pointer;
        border: none; 
        padding: 5px 10px;
        margin: 5px 0;
        border-radius: 5px;
        /* height: min-content; */
    }
`