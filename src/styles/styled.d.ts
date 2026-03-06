import "styled-components";

declare module "styled-components" {
    export interface DefaultTheme {
        colors: {
            bg: string;
            header: string;
            nav: string;
            main: string;
            textLight: string;
            textDark: string;
            danger: string;
        };
        layout: {
            maxWidth: number;
        };
    }
}