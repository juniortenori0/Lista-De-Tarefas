import { v4 as uuidv4 } from 'uuid';
import React, { useState } from 'react';


import { Container, TodoList, Input, Button, ListItem, Trash, Check } from './styles.js';

function App() {

  const [list, setList] = useState([]);
  const [inputTask, setInputTask] = useState('');

  function inputMudou(event) {
    setInputTask(event.target.value);
  }

  function cliqueiNoBotao() {
    if(inputTask.trim() === '') {
      alert('Digite uma tarefa válida');
      return;
    }
    setList([...list, { id: uuidv4(), task: inputTask, finished: false }]);
  }
  
  
  function finalizarTarefa(id) {

  const newList = list.map((item) => 
     item.id === id ? { ...item, finished: !item.finished } : item
    )

     setList(newList);
  }

  function deletarItem(id) {
    const newList = list.filter((item) => item.id !== id);
    setList(newList);
  }

  return (
    <Container>
      <TodoList>
      <Input onChange={inputMudou} placeholder="O que tenha para fazer..." />
      <Button onClick={cliqueiNoBotao}>Adicionar</Button>

      <ul>
        {
        list.length === 0 ? <p>Não há tarefas cadastradas</p> :
        
        list.map((item) => (
          <ListItem isFinished={item.finished} key={item.id}>
          
          <Check onClick={() => finalizarTarefa(item.id)} />
          <li>{item.task}</li>
          <Trash onClick={() => deletarItem(item.id)} />
          </ListItem>
        ))}
      </ul>
      </TodoList> 
    </Container>
      
  )
}

export default App


