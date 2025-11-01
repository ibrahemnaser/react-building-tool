function App() {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <Header />
      <p>You clicked {count} times</p>
      <Button onUpdate={(amount) => setCount(count + amount)} />
    </div>
  );
}
