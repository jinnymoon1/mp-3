import styled from "styled-components";

const StyledMain = styled.main`
    width: 100%;
    background-color: #e9e3dd;
    padding: 16px 18px 28px 18px;
    border-top: 4px solid #e4dccf;
    min-height: calc(100vh - 170px);
    box-sizing: border-box;
`;

export default function Experience() {
    return (
        <StyledMain>
            <h3>Experience</h3>

            <h3>BU LINK (Leadership, Internship, Networking, Knowledge)</h3>
            <p>Experience information sourced from my LinkedIn profile snippet (BU LINK).</p>

            <h3>Software / Project Experience (GitHub)</h3>
            <p>Selected repositories from my GitHub profile. Each item includes the repository name and its core purpose.</p>

            <ul>
                <li>
                    <strong>Notification-on-shared-Google-Document</strong> — Notifications when a shared Google Doc is opened by the owner/editor.
                    <br />
                    <a href="https://github.com/jinnymoon0/Notification-on-shared-Google-Document">Repository link</a>
                </li>

                <li style={{ marginTop: "0.75rem" }}>
                    <strong>SupercaliSummarizer-AI</strong> — Free bilingual lecture-notes summarizer using Cloudflare Workers AI.
                    <ul>
                        <li>Automatic language detection (Korean ↔ English) + translation</li>
                    </ul>
                    <a href="https://github.com/jinnymoon0/SupercaliSummarizer-AI">Repository link</a>
                </li>
            </ul>
        </StyledMain>
    );
}