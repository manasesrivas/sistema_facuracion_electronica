import { GlobalStyles } from "./styles/GlobalStyles";
import { styled, AppRoutes, SideBar, useForm, BrowserRouter, getClientByName, getClient, getProduct, getProductByName } from './index';
import { useState } from "react";

function App(){
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [clients, setClients] = useState([]);
    const [products, setProduct ] = useState([])
    
    const { register, handleSubmit, setValue, getValue } = useForm()

    const onSubmitSearchProduct = handleSubmit( async(data) => {
        if(data.productSearch === "") return
        
        const res = await getProduct(data.productSearch)
        setValue('quantity', res.data.quantity)
        setValue('unit_measurement', res.data.unit_measurement)
        setValue('productName', res.data.name)
        setValue('price', res.data.price/100)
        console.log(res.data)
    })

    const onSubmitSearchClient = handleSubmit( async (data) => {
        
        if(data.nameSearch ==="") return
        console.log(data.nameSearch)
        
        const res = await getClient(data.nameSearch)
        
        console.log(`peticion: ${res.data.name}`)
        setValue('name', res.data.name)
        setValue('nit', res.data.nit)
    })
    
    const onChange = async (e) => {
        if(e.target.value ==="") return
        const res = await getClientByName(e.target.value)
        setClients(res.data)
        console.log(res.data)
    }
    
    const onChangeProduct = async (e) => {
        if(e.target.value === "") return
        const res = await getProductByName(e.target.value)
        setProduct(res.data)
    }

    const onClickCreateSale = async () => {
        console.log(getValue('name'))
    }
    
    
    return (
        <Container>
            <GlobalStyles />
            <BrowserRouter>
                <SideBar onOpenModal={()=>setIsModalOpen(true)} />
                <ContainerContent>
                    <AppRoutes />
                </ContainerContent>

                <Modal id='modal' open={isModalOpen}>
                    <header className="modal__header">
                        <h2 className="modal__title" id="modalTitle">Realizar una venta</h2>
                        <p className="text__close" onClick={ () => setIsModalOpen(false) }>Cancelar</p>
                    </header>

                    <section className="modal__content">
                        <div className="form__modal">

                            <form className="modal__search" onSubmit={ onSubmitSearchClient }>
                                <div>
                                    <label htmlFor="">Cliente</label>
                                    <input list="clients" type="text" {...register("nameSearch", {onChange: onChange})}/>
                                    <datalist id="clients">
                                        {
                                            
                                            clients.map(
                                                (client)=>(
                                                    <option key={ client.id } value={ client.id }>{ client.name }</option>
                                                )
                                            )
                                        }
                                    </datalist>
                                </div>
                                <button>Buscar</button>
                            </form>

                            <div className="data__client">
                                <div>
                                    <label htmlFor="name">Nombre</label>
                                    <input type="text" {...register('name', {disabled: true}) }/>
                                </div>

                                <div >
                                    <label htmlFor="int">NIT</label>
                                    <input type="text" {...register('nit', {disabled: true})}/>
                                </div>
                            </div>

                            <h3>Productos</h3>
                            <form className="modal__search" onSubmit={ onSubmitSearchProduct }>
                                <div>
                                    <label htmlFor="">Producto</label>
                                    <input list="products" type="text" {...register("productSearch", {onChange: onChangeProduct})}/>
                                    <datalist id="products">
                                        {
                                            
                                            products.map(
                                                (product)=>(
                                                    <option key={ product.id } value={ product.id }>{ product.name }</option>
                                                )
                                            )
                                        }
                                    </datalist>
                                </div>
                                <button>Buscar</button>
                            </form>
                            <div className="data__client">
                                <div>
                                    <label htmlFor="name">Cantidad</label>
                                    <input type="text" {...register('quantity', {disabled: true}) }/>
                                </div>

                                <div >
                                    <label htmlFor="int">Unidad de medida</label>
                                    <input type="text" {...register('unit_measurement', {disabled: true})}/>
                                </div>
                            </div>
                            <div className="padding">
                                <label htmlFor="">Producto</label>
                                <input type="text" {...register('productName', {disabled: true})} />
                            </div>
                            <div className="padding">
                                <label htmlFor="">Precio</label>
                                <input type="text" {...register('price', {disabled: true})} />
                            </div>
                            <div className="button-venta">
                                <button className="button-venta" onClick={ onClickCreateSale }>Vender</button>
                            </div>
                        </div>

                    </section>
                </Modal>
            </BrowserRouter>
        </Container>
    )
}

const Modal = styled.dialog`
    border: none;
    border-radius: 16px;
    width: 90vw;
    max-width: 480px;
    background: white;
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
    margin: auto;
    
    opacity: 0;
    transform: scale(.5);
    transition-property: opacity, transform, display;
    transition-duration: .25s;
    transition-behavior: allow-discrete;
    
    &::backdrop {
        background-color: rgba(0, 0, 0, 0.749);
    }
        
    &[open] {
        opacity: 1;
        transform: scale(1);
    }
            
    @starting-style{
        &[open] {
            opacity: 0;
            transform: scale(.5);
        }
    }


    .text__close{
        color: #935af8;
        cursor: pointer;
    }

    .modal__header{
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px;
    }

    & .button-venta{
        display: flex;
        justify-content: center;
    }
    
    & .padding{
        padding: 0 20px;
    }
    
    & input{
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
        }
    }

    & h3{
        padding: 20px;
    }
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
    
    
    .data__client{
        display: grid;
        grid-template-columns: 1fr 1fr;
        padding: 0 20px 0 20px;    
        gap: 10px;
    }
    .modal__search{
        padding: 0 20px 0 20px;
        display: flex;
        gap: 5px;
        align-items: end;
        
    
        & div{
            width: 100%;
        }
        

   
        
    }



`


const Container = styled.main`
    display: flex;
    padding: 20px;
    gap: 30px;
`

const ContainerContent = styled.div`
    flex-grow: 1;
    max-height: 90vh;
    /* margin: 20px 0; */
    overflow-y: scroll;
    /* overflow: hidden; */
`

export default App;