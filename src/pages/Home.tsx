import styled from "styled-components";

const StyledMain = styled.main`
    width: 70%;
    background-color: ${({ theme }) => theme.colors.main};
    min-height: 100vh;
    padding: 2vw;
    box-sizing: border-box;

    @media screen and (max-width: 750px) {
        width: 100%;
    }
`;

const HomeTop = styled.div`
    display: flex;
    align-items: flex-start;
    gap: 2vw;
    margin-top: 1rem;

    img {
        max-width: 220px;
        width: 100%;
        height: auto;
    }

    @media screen and (max-width: 750px) {
        display: block;
        text-align: center;

        img {
            margin-bottom: 1rem;
        }
    }
`;

const BottomText = styled.p`
    margin-top: 1rem;
`;

export default function Home() {
    return (
        <StyledMain>
            <h3>Home</h3>
            <HomeTop id="home-top">
                <img src="/images/profile.jpg" alt="Jinny Moon profile" />
                <p>
                    My name is Jinny Moon, and I am a Computer Science student at Boston University.
                    This website is my online resume. Use the navigation links to view my education,
                    experience, achievements, certifications, projects, and references.
                </p>
            </HomeTop>

            <BottomText>
                Welcome to my website. Here you will find my <strong><em><u>Education</u></em></strong> and{" "}
                <strong><em><u>Experience</u></em></strong> history, as well as other information that may be of interest.
            </BottomText>
        </StyledMain>
    );
}