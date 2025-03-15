import React,{useState,useEffect} from 'react';
import ReactDOM from 'react-dom';
import App from './App.js'


import { createRoot } from 'react-dom/client';

const container = document.getElementById('app');
const root = createRoot(container);
root.render(<App/>)

//window.onload=()=>ReactDOM.render(<App />,document.getElementById('app'));