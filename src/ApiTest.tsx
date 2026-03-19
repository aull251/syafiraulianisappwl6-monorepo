import { useState } from "react";
import { Button } from "@/components/ui/button";

function App() {
    const [response, setResponse] = useState("");

    const handleClick = async () => {
        try {
            const res = await fetch("http://localhost:3000/users");
            const data = await res.json();

            setResponse(JSON.stringify(data, null, 2));
        } catch (error) {
            console.error(error);
            setResponse("Error connecting to server");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-4">
            <Button onClick={handleClick}>Get Response</Button>

            <div className="p-4 border rounded w-96">
                <b>Server Response:</b>
                <pre>{response}</pre>
            </div>
        </div>
    );
}

export default App;