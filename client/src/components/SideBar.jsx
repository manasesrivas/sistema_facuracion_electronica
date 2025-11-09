import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const SideBar = ({onOpenModal}) => {
    return (
        <SideBarStyle className="sidebar">

            <ul className="sidebar__list">
                <li className="sidebar__element ">
                    <svg className="sidebar__icon sidebar__icon--logo" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><path fill="#935af8" d="M3 18v-2h18v2zm0-5v-2h18v2zm0-5V6h18v2z"/></svg>

                    <div className="sidebar__hide">
                        <h2 className="sidebar__title">
                            ESME
                        </h2>
                    </div>
                </li>
                
                <NavLink to='/' className={({isActive}) => isActive ? 'sidebar__element--selected' : ''}>
                    <li className="sidebar__element">
                        <svg className="sidebar__icon" xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" d="M22 22H2m0-11l8.126-6.5a3 3 0 0 1 3.748 0L22 11"></path><path strokeLinecap="round" d="M15.5 5.5v-2A.5.5 0 0 1 16 3h2.5a.5.5 0 0 1 .5.5v5" opacity={0.5}></path><path strokeLinecap="round" d="M4 22V9.5M20 22V9.5"></path><path d="M15 22v-5c0-1.414 0-2.121-.44-2.56C14.122 14 13.415 14 12 14s-2.121 0-2.56.44C9 14.878 9 15.585 9 17v5m5-12.5a2 2 0 1 1-4 0a2 2 0 0 1 4 0Z" opacity={0.5}></path></g></svg>    
                        <div className="sidebar__hide">
                            <p className="sidebar__text">Inicio</p>
                        </div>
                    </li>
                </NavLink>

                <NavLink to='/products' className={({isActive}) => isActive ? 'sidebar__element--selected' : ''}>
                    <li className="sidebar__element">
                        <svg className="sidebar__icon" xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 2048 2048"><path fill="currentColor" d="m960 120l832 416v1040l-832 415l-832-415V536zm625 456L960 264L719 384l621 314zM960 888l238-118l-622-314l-241 120zM256 680v816l640 320v-816zm768 1136l640-320V680l-640 320z"></path></svg>
                        <div className="sidebar__hide">
                            <p className="sidebar__text">
                                Productos
                            </p>
                        </div>
                    </li>
                </NavLink>

                <NavLink to='/clients' className={({isActive}) => isActive ? 'sidebar__element--selected' : ''}>
                    <li className="sidebar__element">
                        <svg className="sidebar__icon" xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M1 17.2q0-.85.438-1.562T2.6 14.55q1.55-.775 3.15-1.162T9 13t3.25.388t3.15 1.162q.725.375 1.163 1.088T17 17.2v.8q0 .825-.587 1.413T15 20H3q-.825 0-1.412-.587T1 18zM21 20h-2.55q.275-.45.413-.962T19 18v-1q0-1.1-.612-2.113T16.65 13.15q1.275.15 2.4.513t2.1.887q.9.5 1.375 1.112T23 17v1q0 .825-.587 1.413T21 20M9 12q-1.65 0-2.825-1.175T5 8t1.175-2.825T9 4t2.825 1.175T13 8t-1.175 2.825T9 12m10-4q0 1.65-1.175 2.825T15 12q-.275 0-.7-.062t-.7-.138q.675-.8 1.038-1.775T15 8t-.362-2.025T13.6 4.2q.35-.125.7-.163T15 4q1.65 0 2.825 1.175T19 8M3 18h12v-.8q0-.275-.137-.5t-.363-.35q-1.35-.675-2.725-1.012T9 15t-2.775.338T3.5 16.35q-.225.125-.363.35T3 17.2zm6-8q.825 0 1.413-.587T11 8t-.587-1.412T9 6t-1.412.588T7 8t.588 1.413T9 10m0-2"></path></svg>
                        <div className="sidebar__hide">
                            <p className="sidebar__text">
                                Clientes
                            </p>
                        </div>
                    </li>
                </NavLink>
                
                <NavLink to='/sales' className={({isActive}) => isActive ? 'sidebar__element--selected' : ''}>
                    <li className="sidebar__element">
                        <svg className="sidebar__icon" xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M9.5 16h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1c.28 0 .5.22.5.5s-.22.5-.5.5m.5-2.5c0-.28-.22-.5-.5-.5h-1c-.28 0-.5.22-.5.5s.22.5.5.5h1c.28 0 .5-.22.5-.5m0-2c0-.28-.22-.5-.5-.5h-1c-.28 0-.5.22-.5.5s.22.5.5.5h1c.28 0 .5-.22.5-.5m3 4c0-.28-.22-.5-.5-.5h-1c-.28 0-.5.22-.5.5s.22.5.5.5h1c.28 0 .5-.22.5-.5m0-2c0-.28-.22-.5-.5-.5h-1c-.28 0-.5.22-.5.5s.22.5.5.5h1c.28 0 .5-.22.5-.5m0-2c0-.28-.22-.5-.5-.5h-1c-.28 0-.5.22-.5.5s.22.5.5.5h1c.28 0 .5-.22.5-.5m3 4c0-.28-.22-.5-.5-.5h-1c-.28 0-.5.22-.5.5s.22.5.5.5h1c.28 0 .5-.22.5-.5m0-2c0-.28-.22-.5-.5-.5h-1c-.28 0-.5.22-.5.5s.22.5.5.5h1c.28 0 .5-.22.5-.5m0-2c0-.28-.22-.5-.5-.5h-1c-.28 0-.5.22-.5.5s.22.5.5.5h1c.28 0 .5-.22.5-.5M17 4H7v2h10z" opacity={0.3}></path><path fill="currentColor" d="M17 2H7c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2m0 4H7V4h10zm3 16H4c-1.1 0-2-.9-2-2v-1h20v1c0 1.1-.9 2-2 2m-1.47-11.81A2.01 2.01 0 0 0 16.7 9H7.3c-.79 0-1.51.47-1.83 1.19L2 18h20zM9.5 16h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1c.28 0 .5.22.5.5s-.22.5-.5.5m0-2h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1c.28 0 .5.22.5.5s-.22.5-.5.5m0-2h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1c.28 0 .5.22.5.5s-.22.5-.5.5m3 4h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1c.28 0 .5.22.5.5s-.22.5-.5.5m0-2h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1c.28 0 .5.22.5.5s-.22.5-.5.5m0-2h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1c.28 0 .5.22.5.5s-.22.5-.5.5m3 4h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1c.28 0 .5.22.5.5s-.22.5-.5.5m0-2h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1c.28 0 .5.22.5.5s-.22.5-.5.5m0-2h-1c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h1c.28 0 .5.22.5.5s-.22.5-.5.5"></path></svg>
                        <div className="sidebar__hide">
                            <p className="sidebar__text">
                                Ventas
                            </p>
                        </div>
                    </li>
                </NavLink>
                


                <li className="sidebar__element">
                    <svg className="sidebar__icon" xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth={1.5}><path strokeLinejoin="round" d="M15 12H2m0 0l3.5-3M2 12l3.5 3"></path><path d="M9.002 7c.012-2.175.109-3.353.877-4.121C10.758 2 12.172 2 15 2h1c2.829 0 4.243 0 5.122.879C22 3.757 22 5.172 22 8v8c0 2.828 0 4.243-.878 5.121c-.769.769-1.947.865-4.122.877M9.002 17c.012 2.175.109 3.353.877 4.121c.641.642 1.568.815 3.121.862"></path></g></svg>
                    <div className="sidebar__hide">
                        <form action="" method="post">
                            <p className="sidebar__text">Cerrar Sesion</p>
                        </form>
                    </div>
                </li>

                <ContentSvgButton>
                    <svg onClick={ onOpenModal } xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 20 20"><path d="M11 9V5H9v4H5v2h4v4h2v-4h4V9zm-1 11a10 10 0 1 1 0-20a10 10 0 0 1 0 20"></path></svg>
                </ContentSvgButton>
            
            </ul>


        </SideBarStyle>

    )
}

const ContentSvgButton = styled.li`
    margin-top: auto;
    display: grid;
    justify-content: center;
    fill: #935af8;
    & svg{
        width: 40px;
        height: 40px;
        &:hover{
            cursor: pointer;
        }
    }
`



const SideBarStyle = styled.aside`
    background: #f6f3ff;
    width: max-content;
    height: 90vh;
    border: 1px solid #c8b4fe;
    border-radius: 10px;
    padding: 2em 1em;
    position: sticky;
    top: 20px;

    & a{
        text-decoration: none;
    }

    &:hover .sidebar__element{
        grid-template-columns: 40px 1fr;
    }


    .sidebar__list{
        list-style: none;
        /* padding: 0; */
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: .4rem;
    }

    .sidebar__element{
        padding: .8rem 1.3rem;
        border-radius: 3px;

        display: grid;
        align-items: center;
        grid-template-columns: 30px 0fr;

        color: rgb(76, 76, 76);
        fill: gray;

        transition: grid-template-columns .4s;

        &:not(:has(.sidebar__icon--logo)):hover{
            background-color: #dfd6fe;
            fill: #935af8;
            color: #8638ef;
            cursor: pointer;
        }
    }



    .sidebar__element:has(.sidebar__icon--logo){
        margin-bottom: 1rem;
    }

    .sidebar__icon{
        width: 100%;
        overflow: hidden;
        justify-self: center
    }

    .sidebar__text, .sidebar__title{
        margin-left: 15px;
        white-space: nowrap;
    }

    .sidebar__hide{
        overflow: hidden;
    }

    .sidebar__element--selected .sidebar__element{
        background: #935af8;
        fill: white;
        color: white;
        pointer-events: none;
    }
`
