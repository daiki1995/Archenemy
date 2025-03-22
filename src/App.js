
import React,{useState,useEffect} from 'react';
import ReactDom from'react-dom';
import "./style.css";

import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

import Strategy from '../strategy/strategy-test.json';

function App(){
    //const strategyList = JSON.parse(Strategy);

    //計略を選定するのに必要な変数
    const strategyList=Strategy.Cards
    const[strategyCount,setstrategyCount]=useState(0);
    const[startF,setStartF]=useState(false);
    const[strategyChoise,setStrategyChoise]=useState([]);
    
    //画面に表示する内容
    const[strategyOrder,setStrategyOrder]=useState("")
    const[strategyTitle,setStrategyTitle]=useState("");
    const[strategyText,setStrategyText]=useState("");
    const[strategyImage,setStrategyImage]=useState("");

    //一番最初に読み込まれた場合
    useEffect(()=>{
        if(startF){
            setStrategyOrder("第"+(strategyCount+1)+"計略")
            setStrategyTitle(strategyList[strategyChoise[strategyCount]].Title)
            setStrategyText(strategyList[strategyChoise[strategyCount]].Text)
            setStrategyImage(strategyList[strategyChoise[strategyCount]].Image)
        }
    },[startF])

    //２回目以降に読み込まれた場合
    useEffect(()=>{
        if(startF){
            setStrategyOrder("第"+(strategyCount+1)+"計略")
            setStrategyTitle(strategyList[strategyChoise[strategyCount]].Title)
            setStrategyText(strategyList[strategyChoise[strategyCount]].Text)
            setStrategyImage(strategyList[strategyChoise[strategyCount]].Image)
        }
    },[strategyCount])

    function clickStrategyActivate(){
        
        //初めて計略実行が読み込まれた場合
        if(startF==false){
            //ここで、計略カードを選択する
            let list=[]
            let i=0
            let powerSum=0

            //範囲内でのランダムな数字を生成
            let randomNum=Math.floor(Math.random(3)*strategyList.length)
            //将来的に10回ループとして考えた方が良い
            while(i<3){
                //パワーの合計が規定の値以下で同じ番号を選ばれていないかを判定している。
                if(list.includes(randomNum)==false){
                    //パワーを追加
                    powerSum=powerSum+strategyList[randomNum].Power
                    if(powerSum<4){
                        list.push(randomNum)
                        i++
                    }
                }else{
                    randomNum=Math.floor(Math.random(3)*strategyList.length)
                }
                /*
                console.log(list)
                console.log(powerSum)*/
            }

            //作成した計略リストをセットする
            setStrategyChoise(list)

        }else if(strategyCount<2){
            setstrategyCount(strategyCount+1)
            console.log(strategyCount)
        }else{
            setstrategyCount(0)
        }
        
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
                        <div>{strategyOrder}</div>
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