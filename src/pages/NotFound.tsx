import styled from "styled-components";
import { Link } from "react-router-dom";

const StyledMain = styled.main`
  width: 100%;
  background-color: #e9e3dd;
  padding: 16px 18px 28px 18px;
  border-top: 4px solid #e4dccf;
  min-height: calc(100vh - 170px);
  box-sizing: border-box;
`;

export default function NotFound() {
    return (
        <StyledMain>
            <h3>Page Not Found</h3>
            <p>
                Go back <Link to="/">Home</Link>.
            </p>
        </StyledMain>
    );
}