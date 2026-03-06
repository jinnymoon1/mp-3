import { useReducer } from "react";

type CalcState = {
    first: string;
    second: string;
    output: string;
    isError: boolean;
};

type Action =
    | { type: "set_first"; value: string }
    | { type: "set_second"; value: string }
    | { type: "set_output"; value: string; isError: boolean }
    | { type: "clear" };

const initialState: CalcState = {
    first: "",
    second: "",
    output: "",
    isError: false,
};

function reducer(state: CalcState, action: Action): CalcState {
    switch (action.type) {
        case "set_first":
            return { ...state, first: action.value };
        case "set_second":
            return { ...state, second: action.value };
        case "set_output":
            return { ...state, output: action.value, isError: action.isError };
        case "clear":
            return { ...initialState };
        default:
            return state;
    }
}

function toNumber(s: string): number {
    return Number(s);
}

export function useCalculator() {
    const [state, dispatch] = useReducer(reducer, initialState);

    function setFirst(value: string) {
        dispatch({ type: "set_first", value });
    }

    function setSecond(value: string) {
        dispatch({ type: "set_second", value });
    }

    function showResult(n: number) {
        dispatch({ type: "set_output", value: String(n), isError: n < 0 });
    }

    function showError(msg: string) {
        dispatch({ type: "set_output", value: msg, isError: true });
    }

    function read() {
        const a = toNumber(state.first);
        const b = toNumber(state.second);
        return { a, b };
    }

    function add() {
        const { a, b } = read();
        showResult(a + b);
    }

    function sub() {
        const { a, b } = read();
        showResult(a - b);
    }

    function mul() {
        const { a, b } = read();
        showResult(a * b);
    }

    function div() {
        const { a, b } = read();
        if (b === 0) {
            showError("Error: cannot divide by 0");
            return;
        }
        showResult(a / b);
    }

    // power using a for-loop (no Math.pow, no **)
    function pow() {
        const { a, b } = read();

        if (parseInt(state.second) !== b) {
            showError("Error: exponent must be an integer");
            return;
        }

        if (b === 0) {
            showResult(1);
            return;
        }

        let exp = b;
        let negativeExp = false;

        if (exp < 0) {
            negativeExp = true;
            exp = exp * -1;
        }

        let result = 1;
        for (let i = 0; i < exp; i = i + 1) {
            result = result * a;
        }

        if (negativeExp === true) {
            if (result === 0) {
                showError("Error: division by 0");
                return;
            }
            result = 1 / result;
        }

        showResult(result);
    }

    function clear() {
        dispatch({ type: "clear" });
    }

    return {
        state,
        setFirst,
        setSecond,
        add,
        sub,
        mul,
        div,
        pow,
        clear,
    };
}