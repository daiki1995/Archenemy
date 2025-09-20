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
    // ongoingSchemesをuseStateで管理
    const [ongoingSchemes, setOngoingSchemes] = useState([]);

    //画面に表示する内容
    const[strategyOrder,setStrategyOrder]=useState("")
    const[strategyTitle,setStrategyTitle]=useState("");
    const[strategyText,setStrategyText]=useState("");
    const[strategyImage,setStrategyImage]=useState("");
    const[strategyType,setStrategyType]=useState("");
    const[enemyPower,setEnemyPower]=useState(10);
    // strategyList, strategyChoise, strategyCount は既存の変数と仮定
    const currentStrategy = strategyList[strategyChoise[strategyCount]];

    //一番最初に読み込まれた場合
    useEffect(()=>{
        if(startF){
            reflectionStrategy()
        }
    },[startF])

    //２回目以降に読み込まれた場合
    useEffect(()=>{
        if(startF){
            reflectionStrategy()
        }
    },[strategyCount])

    //計略を画面に反映する関数
    function reflectionStrategy(){
        setStrategyOrder("第"+(strategyCount+1)+"計略")
        setStrategyTitle(strategyList[strategyChoise[strategyCount]].Title)
        setStrategyText(strategyList[strategyChoise[strategyCount]].Text)
        setStrategyType(strategyList[strategyChoise[strategyCount]].Type)
        setStrategyImage(strategyList[strategyChoise[strategyCount]].Image)

        // 持続計略の追加
        if (currentStrategy && currentStrategy.Type === "Ongoning Schem") {
            setOngoingSchemes(prev => {
                // 重複追加防止
                if (prev.find(s => s.Id === currentStrategy.Id)) return prev;
                return [...prev, currentStrategy];
            });
            console.log("持続計略が追加されました;",currentStrategy);
        }
    }

    //計略実行をクリックした時の関数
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
                    if(powerSum<enemyPower){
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
            console.log(strategyImage)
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
                        <div>{strategyType}</div>
                        <div>{strategyTitle}</div>
                        <div>{strategyText}</div>
                        {strategyImage && <img src={strategyImage} alt="" />}
                    </div>

                </TabPanel>

                <TabPanel>
                    
                    <ul>
                        {ongoingSchemes.length === 0 && <li>持続計略はありません</li>}
                        {ongoingSchemes.map(scheme => (
                            <li key={scheme.Id}>
                                <div>{scheme.Title}</div>
                                <div>{scheme.Text}</div>
                                {scheme.Image && <img src={scheme.Image} alt={scheme.Title} style={{maxWidth:'120px'}} />}
                                <button onClick={() => setOngoingSchemes(prev => prev.filter(s => s.Id !== scheme.Id))}>
                                    削除
                                </button>
                            </li>
                        ))}
                    </ul>
                </TabPanel>

                <TabPanel>
    
                    <div style={{marginTop: '16px'}}>
                        <label htmlFor="enemyPowerInput">敵パワー: </label>
                            <input
                                id="enemyPowerInput"
                                type="number"
                                min="1"
                                value={enemyPower}
                                onChange={e => setEnemyPower(Number(e.target.value))}
                                style={{width: '60px', marginLeft: '8px'}}
                            />
                        </div>
                </TabPanel>
              </Tabs>
            </div>
        </div>
    )

}

export default App;