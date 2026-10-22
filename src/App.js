import Button from './component/Button.jsx';
import Card from './component/ui/Card';
import Counter from './component/ui/Counter';
import Form from './component/ui/Form';
import List from './component/ui/List';
import './App.css';

function App() {
  return (
    <>
      <h1>Helloo React</h1>
      <Button />
      <Card 
        name="PJ" 
        description="This is me" 
      />
      <Card 
        name="Angelie" 
        description="This is my friend" 
      />
      <Counter />
      <Form />
      <List />
    </>
  );
}

export default App;