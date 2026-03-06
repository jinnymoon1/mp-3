import styled from "styled-components";
import { useCalculator } from "../hooks/useCalculator";
import type { FormEvent } from "react";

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

const Section = styled.section`
    margin-top: 1rem;
`;

const CalcBox = styled.form`
  margin-top: 0.75rem;
  padding: 1rem;
  border: 2px solid ${({ theme }) => theme.colors.textDark};
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.bg};

  label {
    display: block;
    margin-top: 0.5rem;
  }

  input {
    width: 100%;
    max-width: 420px;
    padding: 0.5rem;
    margin-top: 0.25rem;
    box-sizing: border-box;
  }
`;

const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;

  button {
    padding: 0.5rem 0.8rem;
    cursor: pointer;
  }
`;

const ResultTitle = styled.h3`
  margin-top: 1rem;
`;

const Output = styled.p<{ $error: boolean }>`
  margin-top: 0.75rem;
  font-weight: 700;
  color: ${({ theme, $error }) => ($error ? theme.colors.danger : theme.colors.textDark)};
`;

export default function Projects() {
    const calc = useCalculator();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
    }

    return (
        <StyledMain>
            <h3>Projects</h3>
            <p>Selected work + JavaScript Calculator</p>

            <Section>
                <h3>My GitHub</h3>
                <ul>
                    <li>
                        <a href="https://github.com/jinnymoon0">github.com/jinnymoon0</a>
                    </li>
                    <li>
                        <a href="https://github.com/jinnymoon0/YourMood">YourMood</a>
                    </li>
                    <li>
                        <a href="https://github.com/jinnymoon0/smart-email-sanitizer">Smart-Email-Sanitizer</a>
                    </li>
                </ul>
            </Section>

            <Section>
                <h3>JavaScript Calculator</h3>
                <p>Enter two numbers, then click an operation button. The result appears below.</p>

                <CalcBox onSubmit={handleSubmit}>
                    <label htmlFor="first-number">First number</label>
                    <input
                        id="first-number"
                        value={calc.state.first}
                        onChange={(e) => calc.setFirst(e.target.value)}
                    />

                    <label htmlFor="second-number">Second number</label>
                    <input
                        id="second-number"
                        value={calc.state.second}
                        onChange={(e) => calc.setSecond(e.target.value)}
                    />

                    <ButtonRow>
                        <button type="button" onClick={calc.add}>+</button>
                        <button type="button" onClick={calc.sub}>-</button>
                        <button type="button" onClick={calc.mul}>*</button>
                        <button type="button" onClick={calc.div}>/</button>
                        <button type="button" onClick={calc.pow}>**</button>
                        <button type="button" onClick={calc.clear}>Clear</button>
                    </ButtonRow>

                    <ResultTitle>Result</ResultTitle>
                    <Output id="output" $error={calc.state.isError}>
                        {calc.state.output}
                    </Output>
                </CalcBox>
            </Section>
        </StyledMain>
    );
}