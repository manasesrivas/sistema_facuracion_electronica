import styled from "styled-components"
import video from './video.mp4'
export const Home = () => {
    return (
        <video className="video" src={video} autoPlay loop muted />
    )
}
