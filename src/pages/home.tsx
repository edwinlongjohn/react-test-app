import { useCallback, useState } from "react";
import List from "../components/List";

export default function Home() {
    const [number, setNumber] = useState(0);
    const [isDark, setIsDark] = useState(false);
    const getItems = useCallback(() => {
        return [number, number + 1, number + 2];
    }, [number]);
    const styles ={
        backgroundColor: isDark ? 'black' : 'white',
        color: isDark ? 'white' : 'black',
    }
  return (
    <div className="home p-4" style={styles}>
      <h1 className="text-3xl font-bold mb-4">Welcome to the Home Page</h1>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick = {() => setIsDark(!isDark)}>Toggle Theme</button>
      <br />
      <input  type="number" className="border border-gray-300 rounded py-2 px-4 mt-2"  onChange={(e) => setNumber(Number(e.target.value))} />

      <List getItems={getItems} />
    </div>
  )
}