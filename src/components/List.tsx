import { useEffect, useState } from 'react'
export default function List({getItems}: {getItems: () => number[]}) {

  const [items, setItems] = useState<number[]>(getItems());
  useEffect(() => {
    setItems(getItems());
    console.log('List component updated');
  }, [getItems]);
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}