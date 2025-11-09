import { useEffect, useState } from "react"
import { Link, styled, ButtonLink, getClients } from '../../index'

export const ClientHomePage = () => {
    const [clients, setClient] = useState([])
    useEffect(()=>{
      async function fetchData(){
        const res = await getClients()
        console.log(res)
        res.data.map((p)=>{
          console.log(p)
        })
        setClient(res.data)
      }
      fetchData()
    }, [])
    return(
      <>
      <h2>Clientes</h2> <Link className="link__to_add" to='/client/add'>Agregar</Link>
        <Table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NOMBRE</th>
                    <th>NRC</th>
                    <th>NIT</th>
                    <th>DUI</th>
                    <th>GIRO</th>
                    <th>EMAIL</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                
                  <tr key={client.id}>
                      <td>{ client.id }</td>
                      <td>{ client.name }</td>
                      <td>{ client.nrc }</td>
                      <td>{ client.nit }</td>
                      <td>{ client.dui }</td>
                      <td>{ client.business_activity }</td>
                      <td>{ client.email }</td>
                      <td>
                        < ButtonLink url={`/client/${client.id}`} />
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