import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
import React from 'react';

import dayjs from 'dayjs';
function App() {

    const currentDate = dayjs().format('YYYY MM DD HH:mm:ss');

    return (

        <div>

            <h1>Текущая дата и время:</h1>

            <p>{currentDate}</p>

        </div>

    );

}

export default App;

import React, { useEffect, useState } from 'react';

import axios from 'axios';
useEffect(() => {       axios.get('https://jsonplaceholder.typicode.com/posts/1')
   .then(response => setData(response.data))

            .catch(error => console.error(error));

    }, []);


    return (

        <div>

            <h1>Данные из API:</h1>

            {data ? <pre>{JSON.stringify(data, null, 2)}</pre> :
<p>Загрузка...</p>}

        </div>

    );


export default App;

import React, { useEffect, useState } from 'react';

function App() {
    const [status, setStatus] = useState('Инициализация...');

    useEffect(() => {
        const startBree = async () => {
            try {
                // Динамический импорт Bree (только если это возможно в вашей среде)
                const Bree = (await import('bree')).default; // or const { Bree } = await import('bree');
                const path = require('path');

                const bree = new Bree({
                    root: path.join(__dirname, 'jobs'), // Путь к папке с задачами
                    jobs: [
                        {
                            name: 'my-job',
                            path: 'my-job.js',
                            interval: '10s',
                        },
                    ],
                });

                await bree.start();
                setStatus('Bree работает');
            } catch (error) {
                console.error('Ошибка запуска Bree:', error);
                setStatus('Ошибка: ' + error.message);
            }
        };

        startBree();
    }, []);

    return (
        <div>
            <h1>React App</h1>
            <p>Статус: {status}</p>
        </div>
    );
}

export default App;
import React from 'react';
import keywords from './keywords'; // Укажите правильный путь к файлу keywords.js

function MyComponent() {
  return (
    <div>
      <h1>Ключевые слова:</h1>
      <ul>
        {keywords.map((keyword, index) => (
          <li key={index}>{keyword}</li>
        ))}
      </ul>
    </div>
  );
}

export default MyComponent;
