import { EventEmitter } from 'events';

const myEmitter = new EventEmitter()

function greetHandler(name) {
    console.log('Hello ' + name);
}

function goodbyeHandler(name) {
    console.log('Goodbye  ' + name);
}

//Register event listeners
myEmitter.on('greet', greetHandler);
myEmitter.on('goodbye', goodbyeHandler);

//Emit events
myEmitter.emit('greet', 'Gozie');
myEmitter.emit('goodbye', 'Gozie');

// Error handling
myEmitter.on('error', (err) => {
    console.error('An Error occurred:', err);
});

// simulate error
myEmitter.emit('error', new Error('Something went wrong'));