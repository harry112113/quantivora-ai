import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, StatusBar, Alert, Switch } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const C = {bg:'#080812', panel:'#141426', panel2:'#1c1c32', purple:'#9b6cff', pink:'#e45cff', text:'#f6f2ff', muted:'#aaa4bd', green:'#5ee0ad', line:'#302b48'};
const initialTasks = [
  {id:'login', title:'Daily check-in', detail:'Open Quantivora AI today', points:10, type:'daily'},
  {id:'x-follow', title:'Follow Quantivora on X', detail:'Visit the official X profile', points:25, type:'social'},
  {id:'share', title:'Share a Quantivora update', detail:'Share an official project update', points:20, type:'social'},
  {id:'music', title:'Create your first music preview', detail:'Try the AI Music Studio', points:15, type:'weekly'}
];
const tabs = ['Home','Music','Tasks','Wallet','Profile'];
function Btn({title,onPress,secondary=false,disabled=false}) {
  return <TouchableOpacity disabled={disabled} onPress={onPress} style={{backgroundColor:secondary?C.panel2:C.purple,padding:13,borderRadius:13,alignItems:'center',opacity:disabled ? 0.55 : 1,borderWidth:secondary?1:0,borderColor:C.line}}>
    <Text style={{color:C.text,fontWeight:'800'}}>{title}</Text>
  </TouchableOpacity>;
}
function Label({children}) { return <Text style={{color:C.muted,fontSize:12,marginBottom:6,letterSpacing:1}}>{children}</Text>; }
function Card({children}) { return <View style={{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:18,padding:16,marginBottom:12}}>{children}</View>; }

export default function App() {
  const [tab,setTab]=useState('Home');
  const [points,setPoints]=useState(0);
  const [tasks,setTasks]=useState(initialTasks);
  const [done,setDone]=useState([]);
  const [prompt,setPrompt]=useState('');
  const [genre,setGenre]=useState('Pop');
  const [duration,setDuration]=useState('30 sec');
  const [musicStatus,setMusicStatus]=useState('No preview generated yet.');
  const [admin,setAdmin]=useState(false);
  const [newTitle,setNewTitle]=useState('');
  const [newPoints,setNewPoints]=useState('10');
  const [wallet,setWallet]=useState('Not connected');
  const [username,setUsername]=useState('Quantivora Member');

  useEffect(()=>{(async()=>{
    try {
      const raw=await AsyncStorage.getItem('qvra_demo_state');
      if(raw){const s=JSON.parse(raw);setPoints(s.points||0);setTasks(s.tasks||initialTasks);setDone(s.done||[]);setUsername(s.username||'Quantivora Member');}
    } catch(e) {}
  })();},[]);
  useEffect(()=>{AsyncStorage.setItem('qvra_demo_state',JSON.stringify({points,tasks,done,username})).catch(()=>{});},[points,tasks,done,username]);

  const completeTask=(task)=>{
    if(done.includes(task.id)){Alert.alert('Already completed','This demo task has already been claimed.');return;}
    setDone([...done,task.id]); setPoints(points+Number(task.points));
    Alert.alert('Demo points added',`${task.points} points added to your local testing balance.`);
  };
  const addTask=()=>{
    if(!newTitle.trim()){Alert.alert('Task title required');return;}
    const task={id:'custom-'+Date.now(),title:newTitle.trim(),detail:'Admin-created testing task',points:Math.max(0,Number(newPoints)||0),type:'custom'};
    setTasks([...tasks,task]);setNewTitle('');setNewPoints('10');Alert.alert('Task added','Added on this device in demo mode.');
  };
  const generate=()=>{
    if(!prompt.trim()){Alert.alert('Add a prompt','Describe the song you want to create.');return;}
    setMusicStatus(`Request prepared: ${genre} • ${duration}. Connect a secure music-generation backend to render audio.`);
    Alert.alert('Demo mode','Your music prompt is ready. Real audio generation is not enabled until an AI provider is connected.');
  };
  const connectWallet=()=>Alert.alert('Wallet connection demo','This starter build does not request a seed phrase or private key. Real Phantom connection will be added through a verified wallet adapter and transaction approval flow.');
  const reset=()=>Alert.alert('Reset demo data','Reset points and tasks on this device?',[
    {text:'Cancel',style:'cancel'},
    {text:'Reset',style:'destructive',onPress:async()=>{setPoints(0);setTasks(initialTasks);setDone([]);setWallet('Not connected');await AsyncStorage.removeItem('qvra_demo_state');}}
  ]);

  const header=()=> <View style={{paddingHorizontal:18,paddingTop:12,paddingBottom:14}}>
    <Text style={{color:C.purple,fontSize:12,fontWeight:'900',letterSpacing:3}}>QUANTIVORA</Text>
    <Text style={{color:C.text,fontSize:25,fontWeight:'900'}}>AI <Text style={{color:C.pink}}>STUDIO</Text></Text>
    <Text style={{color:C.muted,fontSize:12}}>Music • Web3 • Community rewards</Text>
  </View>;

  const home=()=> <ScrollView contentContainerStyle={{padding:18,paddingTop:4}}>
    <Card>
      <Label>WELCOME BACK</Label><Text style={{color:C.text,fontSize:22,fontWeight:'900'}}>{username}</Text>
      <Text style={{color:C.muted,marginTop:5}}>Your creative space in the Quantivora ecosystem.</Text>
      <View style={{flexDirection:'row',gap:10,marginTop:18}}>
        <View style={{flex:1,backgroundColor:C.panel2,borderRadius:13,padding:13}}><Label>TEST POINTS</Label><Text style={{color:C.green,fontSize:25,fontWeight:'900'}}>{points}</Text></View>
        <View style={{flex:1,backgroundColor:C.panel2,borderRadius:13,padding:13}}><Label>TASKS DONE</Label><Text style={{color:C.text,fontSize:25,fontWeight:'900'}}>{done.length}</Text></View>
      </View>
    </Card>
    <Text style={{color:C.text,fontSize:17,fontWeight:'800',marginBottom:10}}>Explore Quantivora</Text>
    {[['♫','AI Music Studio','Create a short music concept','Music'],['✓','Daily & Weekly Tasks','Complete community challenges','Tasks'],['◈','Wallet & Rewards','Wallet connection demo and points','Wallet']].map(x=><TouchableOpacity key={x[1]} onPress={()=>setTab(x[3])}><Card><View style={{flexDirection:'row',alignItems:'center',gap:12}}><Text style={{color:C.purple,fontSize:27}}>{x[0]}</Text><View style={{flex:1}}><Text style={{color:C.text,fontWeight:'800',fontSize:16}}>{x[1]}</Text><Text style={{color:C.muted,fontSize:12,marginTop:4}}>{x[2]}</Text></View><Text style={{color:C.purple,fontSize:22}}>›</Text></View></Card></TouchableOpacity>)}
    <Card><Text style={{color:C.pink,fontWeight:'900'}}>TEST BUILD NOTICE</Text><Text style={{color:C.muted,fontSize:12,lineHeight:18,marginTop:6}}>Points and tasks are stored locally on this device. No real QVRA tokens are distributed. Music rendering and live wallet connectivity require secure backend integration.</Text></Card>
  </ScrollView>;

  const music=()=> <ScrollView contentContainerStyle={{padding:18,paddingTop:4}}>
    <Text style={{color:C.text,fontSize:22,fontWeight:'900',marginBottom:5}}>AI Music Studio</Text><Text style={{color:C.muted,marginBottom:18}}>Turn an idea into a short song concept.</Text>
    <Card><Label>DESCRIBE YOUR SONG</Label><TextInput value={prompt} onChangeText={setPrompt} multiline placeholder="Example: An uplifting futuristic pop song about a new beginning..." placeholderTextColor="#77718c" style={{color:C.text,minHeight:105,textAlignVertical:'top',backgroundColor:C.panel2,borderRadius:12,padding:12}}/>
      <Label>GENRE</Label><View style={{flexDirection:'row',flexWrap:'wrap',gap:8,marginBottom:14}}>{['Pop','EDM','Rap','Romantic','Cinematic','Rock'].map(g=><TouchableOpacity key={g} onPress={()=>setGenre(g)} style={{padding:9,borderRadius:10,backgroundColor:genre===g?C.purple:C.panel2}}><Text style={{color:C.text,fontWeight:'700'}}>{g}</Text></TouchableOpacity>)}</View>
      <Label>PREVIEW LENGTH</Label><View style={{flexDirection:'row',gap:8,marginBottom:16}}>{['20 sec','30 sec'].map(d=><TouchableOpacity key={d} onPress={()=>setDuration(d)} style={{padding:10,borderRadius:10,backgroundColor:duration===d?C.purple:C.panel2}}><Text style={{color:C.text}}>{d}</Text></TouchableOpacity>)}</View>
      <Btn title="Prepare music request" onPress={generate}/>
    </Card>
    <Card><Label>STUDIO STATUS</Label><Text style={{color:C.text,lineHeight:21}}>{musicStatus}</Text><Text style={{color:C.muted,fontSize:11,marginTop:10}}>Audio generation is not active in this prototype. No fake download or playback is shown.</Text></Card>
  </ScrollView>;

  const taskPage=()=> <ScrollView contentContainerStyle={{padding:18,paddingTop:4}}>
    <Text style={{color:C.text,fontSize:22,fontWeight:'900'}}>Task Center</Text><Text style={{color:C.muted,marginBottom:16}}>Complete demo tasks to test the points experience.</Text>
    {tasks.map(t=><Card key={t.id}><View style={{flexDirection:'row',justifyContent:'space-between',gap:8}}><View style={{flex:1}}><Text style={{color:C.text,fontWeight:'800',fontSize:15}}>{t.title}</Text><Text style={{color:C.muted,fontSize:12,marginTop:5}}>{t.detail}</Text><Text style={{color:C.green,fontWeight:'900',marginTop:10}}>+{t.points} points • {t.type.toUpperCase()}</Text></View><View style={{justifyContent:'center',minWidth:100}}><Btn title={done.includes(t.id)?'Claimed':'Complete'} secondary={done.includes(t.id)} disabled={done.includes(t.id)} onPress={()=>completeTask(t)}/></View></View></Card>)}
    <Text style={{color:C.muted,fontSize:11,lineHeight:17}}>Social tasks are not automatically verified in this prototype. A production version must verify eligible actions server-side before awarding real rewards.</Text>
  </ScrollView>;

  const walletPage=()=> <ScrollView contentContainerStyle={{padding:18,paddingTop:4}}>
    <Text style={{color:C.text,fontSize:22,fontWeight:'900',marginBottom:15}}>Wallet & Rewards</Text>
    <Card><Label>SOLANA WALLET</Label><Text style={{color:C.text,fontSize:18,fontWeight:'800'}}>{wallet}</Text><Text style={{color:C.muted,fontSize:12,marginVertical:10}}>Connect feature is currently a safe demo placeholder.</Text><Btn title="Connect Phantom (demo)" onPress={connectWallet}/></Card>
    <Card><Label>QVRA REWARD TRACKER</Label><Text style={{color:C.green,fontSize:30,fontWeight:'900'}}>0 QVRA</Text><Text style={{color:C.muted,fontSize:12}}>No real tokens are held or distributed by this test app.</Text></Card>
    <Card><Label>POINTS BALANCE</Label><Text style={{color:C.text,fontSize:30,fontWeight:'900'}}>{points}</Text><Text style={{color:C.muted,fontSize:12}}>Demo points only; not redeemable.</Text></Card>
  </ScrollView>;

  const profile=()=> <ScrollView contentContainerStyle={{padding:18,paddingTop:4}}>
    <Text style={{color:C.text,fontSize:22,fontWeight:'900',marginBottom:15}}>Profile & Settings</Text>
    <Card><Label>DISPLAY NAME</Label><TextInput value={username} onChangeText={setUsername} placeholder="Your display name" placeholderTextColor={C.muted} style={{color:C.text,backgroundColor:C.panel2,borderRadius:10,padding:12}}/><Text style={{color:C.muted,fontSize:11,marginTop:8}}>Stored on this device for testing.</Text></Card>
    <Card><View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><View style={{flex:1}}><Text style={{color:C.text,fontWeight:'800'}}>Admin demo mode</Text><Text style={{color:C.muted,fontSize:11}}>Local-only task management; not secure for public production use.</Text></View><Switch value={admin} onValueChange={setAdmin} trackColor={{true:C.purple,false:C.line}}/></View></Card>
    {admin&&<Card><Text style={{color:C.text,fontWeight:'900',fontSize:17,marginBottom:12}}>Admin • Add a task</Text><Label>TASK TITLE</Label><TextInput value={newTitle} onChangeText={setNewTitle} placeholder="Example: Watch launch video" placeholderTextColor={C.muted} style={{color:C.text,backgroundColor:C.panel2,borderRadius:10,padding:12,marginBottom:12}}/><Label>POINTS</Label><TextInput value={newPoints} onChangeText={setNewPoints} keyboardType="number-pad" style={{color:C.text,backgroundColor:C.panel2,borderRadius:10,padding:12,marginBottom:12}}/><Btn title="Add task to this device" onPress={addTask}/></Card>}
    <Card><Text style={{color:C.text,fontWeight:'800',marginBottom:8}}>Privacy checklist</Text>{['No seed phrase or private key collection','No contacts, SMS, gallery or location permission','No hidden tracking code','No real token transfers in test mode'].map(x=><Text key={x} style={{color:C.green,fontSize:12,marginVertical:4}}>✓ {x}</Text>)}</Card>
    <Btn title="Reset local demo data" secondary onPress={reset}/>
  </ScrollView>;

  const content=tab==='Home'?home():tab==='Music'?music():tab==='Tasks'?taskPage():tab==='Wallet'?walletPage():profile();
  return <SafeAreaView style={{flex:1,backgroundColor:C.bg}}><StatusBar barStyle="light-content" backgroundColor={C.bg}/>{header()}<View style={{flex:1}}>{content}</View>
    <View style={{flexDirection:'row',backgroundColor:'#10101e',borderTopWidth:1,borderTopColor:C.line,paddingVertical:9,paddingHorizontal:4,justifyContent:'space-around'}}>{tabs.map(t=><TouchableOpacity key={t} onPress={()=>setTab(t)} style={{alignItems:'center',padding:5,minWidth:58}}><Text style={{fontSize:17,color:tab===t?C.pink:C.muted}}>{({Home:'⌂',Music:'♫',Tasks:'✓',Wallet:'◈',Profile:'●'})[t]}</Text><Text style={{fontSize:10,color:tab===t?C.text:C.muted,fontWeight:tab===t?'900':'500'}}>{t}</Text></TouchableOpacity>)}</View>
  </SafeAreaView>;
}
