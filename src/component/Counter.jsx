import { useReducer } from "react"

export default function Counter() {
    const [state, dispatch] = useReducer(reducer, 0)

    return (
        <div className="text-2xl flex flex-col justify-center items-center">
            <h1 className="text-3xl text-black  font-bold bg-white w-25 rounded-[5px]">{state}</h1>
            <div className="inline-flex gap-2 mt-3">
                <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold  px-4 border  border-blue-700 rounded"
                    onClick={() => dispatch({ type: "minuse" })}
                >
                    -
                </button>
                <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold  px-4 border  border-blue-700 rounded"
                    onClick={() => dispatch({ type: "pluse" })}
                >
                    +
                </button>
            </div>

            <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold  px-4 border  border-blue-700 rounded mt-2 w-25"
                onClick={() => dispatch({ type: "reset" })}
            >
                Reset
            </button>

        </div>
    )
}

function reducer(state, action) {
    switch (action.type) {
        case 'pluse': {
            if (state === 10) return state;
            return state + 1
        }
        case 'minuse': {
            if (state === 0) return state;
            return state - 1
        }
        case 'reset':
            return 0;

    }
}