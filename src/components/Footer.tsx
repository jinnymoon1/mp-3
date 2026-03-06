import { Link } from "react-router-dom";
import styled from "styled-components";

const FooterWrap = styled.footer`
    background-color: #062349;
    color: #f7f4ee;
    padding: 18px 24px;

    p {
        margin: 0;
        font-size: 0.95rem;
    }

    a {
        color: #f7f4ee;
    }
`;

export default function Footer() {
    return (
        <FooterWrap>
            <p>
                All Rights Reserved by Jinny Moon <Link to="/credits">Credits</Link> &#169;
            </p>
        </FooterWrap>
    );
}