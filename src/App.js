
import React,{useState,useEffect} from 'react';
import ReactDom from'react-dom';
import "./style.css";

import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

import Strategy from '../strategy/strategy-test.json';

function App(){
    //const strategyList = JSON.parse(Strategy);
    const strategyList=Strategy.Cards
    const[strategyCount,setstrategyCount]=useState(0);
    const[startF,setStartF]=useState(false);
    const[strategyChoise,setStrategyChoise]=useState([]);
    
    const[strategyTitle,setStrategyTitle]=useState("");
    const[strategyText,setStrategyText]=useState("");
    const[strategyImage,setStrategyImage]=useState("");

    

    useEffect(()=>{
        console.log(strategyChoise)
        if(startF){
            console.log("setStrategy")
            setStrategyTitle(strategyList[0].Title)
            setStrategyText(strategyList[0].Text)
            setStrategyImage(strategyList[0].Image)
        }
    },[startF])

    function clickStrategyActivate(){
        //ここで、計略カードを選択する
        let list=[]

        //将来的に10回ループとして考えた方が良い
        for(let i=0;i<3;i++){
            
            list.push(Math.floor(Math.random(3)*strategyList.length))
        }
        setStrategyChoise(list)
        setStartF(true)
    }

    return(
        <div>
            <div>
              <Tabs>
                <TabList>
                    <Tab>計略実行</Tab>
                    <Tab>持続計略</Tab>
                    <Tab>設定</Tab>
                </TabList>

                <TabPanel>
                    <div>
                        <button onClick={()=>clickStrategyActivate()}>計略実行</button>
                        <div>{strategyTitle}</div>
                        <div>{strategyText}</div>
                        <div></div>
                    </div>

                </TabPanel>

                <TabPanel>
                    <div>持続計略</div>
                </TabPanel>

                <TabPanel>
                    <div>設定</div>
                </TabPanel>
              </Tabs>
            </div>
        </div>
    )

}

export default App;