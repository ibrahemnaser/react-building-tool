function Button({ onUpdate = () => {} }) {
  return <button onClick={() => onUpdate(5)}>Click Me</button>;
}
