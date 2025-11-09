import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
    *{
        padding: 0;
        margin: 0;
        box-sizing: border-box;
        padding: 0;
        margin: 0;
        font-family: 'Poppins', sans-serif;

        &::-webkit-scrollbar{
            display:none;
        }
    }


    
    body{
        height: 100vh;
        width: 100%;
        /* background: ; */
    }

    .link__to_add{
        text-decoration: none;
        color: #935af8;
    }

    .button__add{
            background: #935af8;
            font-size: 1em;
            color: white;
            cursor: pointer;
            border: none; 
            padding: 5px 10px;
            margin: 5px 0;
            border-radius: 5px;
            height: min-content;
            margin: 10px 0;
            margin-top: auto;
    }

    .video{
        position:fixed;
        top: 0;
        left: 0;
        z-index: -1;
        width: 100%;
        /* height: 100%; */
    }
`
