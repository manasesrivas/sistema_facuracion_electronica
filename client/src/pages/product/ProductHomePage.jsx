import { useEffect, useState } from "react"
import { Link, styled, ButtonLink, getProducts } from '../../index'

export const ProductHomePage = () => {
    const [products, setProducts] = useState([])
    useEffect(()=>{
      async function fetchData(){
        const res = await getProducts()
        res.data.map((p)=>{
          // console.log(p)
        })
        setProducts(res.data)
      }
      fetchData()
    }, [])
    return(
      <>
      <h2>Productos</h2> <Link className="link__to_add" to='/product/add'>Agregar</Link>
        <Table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>MARCA</th>
                    <th>NOMBRE</th>
                    <th>STOCK</th>
                    <th>UNIDAD DE MEDIDA</th>
                    <th>CANTIDAD</th>
                    <th>PRECIO</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                
                  <tr key={product.id}>
                      <td>{ product.id }</td>
                      <td>{ product.brand.name }</td>
                      <td>{ product.name }</td>
                      <td>{ product.stock }</td>
                      <td>{ product.unit_measurement }</td>
                      <td>{ product.quantity }</td>
                      <td>${ product.price/100 }</td>
                      <td>
                        < ButtonLink url={`/product/${product.id}`} />
                      </td>
                  </tr>
                ))}
            </tbody>
        </Table>
      </>
    )
}

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #c8b4fe;
  font-size: 14px;

  & th {
      background-color: #f4f0ff;
      color: #4a3f75;
      font-weight: 600;
  }

  & th, td{
      padding: 10px 14px;
      border: 1px solid #c8b4fe;
      text-align: left;
      white-space: nowrap; /* evita cortes feos de texto */
}
`