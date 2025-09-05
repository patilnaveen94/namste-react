const parent = React.createElement('div', { id: 'parent', xyz: 'abc' }, ['Outside H1',React.createElement('h1', { id: 'heading', xyz: 'abc' },'I am H1 Inside the Parent')]);



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);