import styled from "styled-components";

const StyledMain = styled.main`
    width: 100%;
    background-color: #e9e3dd;
    padding: 16px 18px 28px 18px;
    border-top: 4px solid #e4dccf;
    min-height: calc(100vh - 170px);
    box-sizing: border-box;
`;

export default function Education() {
    return (
        <StyledMain>
            <h3>Education</h3>

            <h3>Boston University</h3>
            <p>B.A. / B.S. in Computer Science (Expected Winter 2027)</p>

            <h3>Relevant Coursework</h3>
            <ul>
                <li>CS111: Introduction to Computer Science I</li>
                <li>CS112: Introduction to Computer Science II</li>
                <li>CS131: Combinatoric Structures</li>
                <li>CS210: Computer Systems</li>
                <li>CS237: Probability in Computing</li>
                <li>CS391: Web Application Development</li>
                <li>CS460: Introduction to Database Systems</li>
            </ul>
        </StyledMain>
    );
}