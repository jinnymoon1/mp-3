import { Link, useMatch, useResolvedPath } from "react-router-dom";
import styled from "styled-components";
import type { ReactNode } from "react";

const Li = styled.li<{ $active: boolean }>`
    margin-bottom: 14px;

    a {
        color: ${({ theme }) => theme.colors.textLight};
        text-decoration: none;
        display: block;

        width: 95px;
        height: 95px;
        line-height: 95px;
        text-align: center;

        border: 2px solid ${({ theme }) => theme.colors.textLight};
        border-radius: 50%;

        ${({ $active }) => ($active ? "font-weight: 700;" : "")}
    }

    @media screen and (max-width: 750px) {
        margin: 8px;

        a {
            width: 80px;
            height: 80px;
            line-height: 80px;
        }
    }
`;

export default function CustomLink(props: { to: string; children: ReactNode }) {
    const resolvedPath = useResolvedPath(props.to);
    const isActive = useMatch({ path: resolvedPath.pathname, end: true }) !== null;

    return (
        <Li $active={isActive}>
            <Link to={props.to}>{props.children}</Link>
        </Li>
    );
}