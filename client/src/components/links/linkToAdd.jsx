import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const LinkToAdd = ({url, text}) => {
    return (
        <Link to={url} >{ text }</Link>
    )
}