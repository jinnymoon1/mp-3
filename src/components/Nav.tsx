import { Link } from "react-router-dom";
import styled from "styled-components";

const StyledNav = styled.nav`
    background-color: ${({ theme }) => theme.colors.nav};
    padding: 2vw;
    width: 30%;

    @media screen and (max-width: 750px) {
        width: 100%;
    }
`;

const StyledList = styled.ul`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-left: 0;
    list-style: none;

    @media screen and (max-width: 750px) {
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
    }
`;

const StyledListItem = styled.li`
    width: 80%;
    margin: 8% auto;
    padding: 1% 3%;
    border: 5px solid ${({ theme }) => theme.colors.textLight};
    border-radius: 50%;
    text-align: center;
    aspect-ratio: 1 / 1;
    display: flex;
    align-items: center;
    justify-content: center;

    @media screen and (max-width: 750px) {
        width: 90px;
        margin: 1%;
        padding: 1%;
    }
`;

const StyledLink = styled(Link)`
    font: normal small-caps bold calc(2px + 1.4vw) Helvetica, Arial, sans-serif;
    color: ${({ theme }) => theme.colors.textLight};
    text-decoration: none;

    @media screen and (max-width: 750px) {
        font-size: calc(2px + 1vw);
    }
`;

export default function Nav() {
    return (
        <StyledNav>
            <StyledList>
                <StyledListItem>
                    <StyledLink to="/">Home</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/education">Education</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/experience">Experience</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/achievements">Achievements</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/certifications">Certifications</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/projects">Projects</StyledLink>
                </StyledListItem>
                <StyledListItem>
                    <StyledLink to="/references">References</StyledLink>
                </StyledListItem>
            </StyledList>
        </StyledNav>
    );
}