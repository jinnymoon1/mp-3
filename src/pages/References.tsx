import styled from "styled-components";

const StyledMain = styled.main`
    width: 100%;
    background-color: #e9e3dd;
    padding: 16px 18px 28px 18px;
    border-top: 4px solid #e4dccf;
    min-height: calc(100vh - 170px);
    box-sizing: border-box;
`;

export default function References() {
    return (
        <StyledMain>
            <h3>References</h3>
            <p>Jinny Moon: moon4@bu.edu</p>
        </StyledMain>
    );
}