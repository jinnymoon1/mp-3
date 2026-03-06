import styled from "styled-components";

const HeaderWrap = styled.header`
    background-color: #062349;
    color: #f7f4ee;
    padding: 14px 24px 18px 24px;
    text-align: left;

    h1 {
        margin: 0;
        font-size: 2.3rem;
        line-height: 1.1;
        font-weight: 700;
    }

    p {
        margin: 2px 0 0 0;
        font-size: 1.15rem;
        font-weight: 600;
    }

    @media screen and (max-width: 900px) {
        text-align: center;
    }
`;

export default function Header() {
    return (
        <HeaderWrap>
            <h1>Jinny Moon</h1>
            <p>My Online Resume</p>
        </HeaderWrap>
    );
}