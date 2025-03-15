
import React,{useState,useEffect} from 'react';
import ReactDom from'react-dom';

import Strategy from '../strategy/strategy-test.json';

function App(){
    //const strategyList = JSON.parse(Strategy);
    const strategyList=Strategy
    console.log(strategyList.Card[0]);

    

    return(
        <div>test</div>
    )

}

export default App;