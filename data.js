const CREATURES=[{"id":"a01","f":["orange","pink","yellow","brown"]},{"id":"a02","f":["blue","orange","pink"]},{"id":"a03","f":["purple","blue","green"]},{"id":"a04","f":["pink","blue","orange"]},{"id":"a05","f":["blue","pink"]},{"id":"a06","f":["blue","yellow"]},{"id":"a07","f":["yellow","brown","orange"]},{"id":"a08","f":["pink","blue","green"]},{"id":"a09","f":["pink","blue","green","orange","brown","red"]},{"id":"a10","f":["red","pink","orange","brown"]},{"id":"a11","f":["yellow","green","blue","pink"]},{"id":"a12","f":["orange","pink","blue","purple","brown","yellow"]},{"id":"a13","f":["green","yellow"]},{"id":"a14","f":["blue","pink","purple","green"]},{"id":"a15","f":["orange","blue","pink","brown"]},{"id":"a16","f":["yellow","blue","green","pink","red"]},{"id":"a17","f":["orange","brown","pink","red","blue"]},{"id":"a18","f":["red","yellow","green","brown"]},{"id":"a19","f":["pink","yellow"]},{"id":"a20","f":["green","pink","purple"]},{"id":"a21","f":["blue","pink","orange"]},{"id":"a22","f":["red","blue","brown"]},{"id":"a23","f":["yellow","pink","green"]},{"id":"a24","f":["orange","purple","brown"]},{"id":"a25","f":["red","brown","yellow"]},{"id":"b01","f":["blue","pink","brown"]},{"id":"b02","f":["orange","green","red","brown","purple"]},{"id":"b03","f":["pink","red","green","yellow","orange","blue"]},{"id":"b04","f":["pink","yellow","red","brown"]},{"id":"b05","f":["purple","red","yellow","orange","green","brown"]},{"id":"b06","f":["yellow","blue","purple"]},{"id":"b07","f":["pink","red","green","purple","blue","brown","orange"]},{"id":"b08","f":["purple","pink","green","blue"]},{"id":"b09","f":["blue","green","red","purple","yellow","brown"]},{"id":"b10","f":["yellow","blue","green","orange","red"]},{"id":"b11","f":["brown","purple","pink"]},{"id":"b12","f":["yellow","red","green"]},{"id":"b13","f":["blue","red","pink","brown","orange","yellow"]},{"id":"b14","f":["blue","green"]},{"id":"b15","f":["orange","pink","red","green","yellow","brown"]},{"id":"b16","f":["pink","blue","purple","brown","orange","red"]},{"id":"b17","f":["orange","purple","pink","yellow","brown"]},{"id":"b18","f":["green","red"]},{"id":"b19","f":["yellow","orange","red","brown"]},{"id":"b20","f":["pink","green","yellow","blue","red","brown"]},{"id":"b21","f":["green","pink","red"]},{"id":"b22","f":["pink","purple","green","orange","blue","yellow","brown"]},{"id":"b23","f":["pink","blue"]},{"id":"b24","f":["green","blue","yellow","pink","orange"]},{"id":"b25","f":["pink","blue","red","brown"]}];
const MON_FAMS={"m01":["purple","red","brown","pink"],"m02":["blue","red"],"m03":["purple","yellow","blue","pink"],"m04":["pink"],"m05":["red","brown"],"m06":["blue"],"m07":["orange","brown"],"m08":["pink"],"m09":["red","brown"],"m10":["yellow","red","brown"],"m11":["green","yellow","red"],"m12":["purple","orange","red","brown"],"m13":["pink","green","red"],"m14":["blue","pink"],"m15":["yellow","red"],"m16":["blue","yellow","green","pink"]};
const FAM={
 red:{zh:'紅',hex:'#E8553A'},orange:{zh:'橙',hex:'#F39A2B'},yellow:{zh:'黃',hex:'#F2C14E'},
 green:{zh:'綠',hex:'#7DC243'},blue:{zh:'藍',hex:'#3D7FD9'},purple:{zh:'紫',hex:'#8E6BD1'},
 pink:{zh:'粉紅',hex:'#F28DB8'},brown:{zh:'棕',hex:'#9A6B4F'},
 black:{zh:'黑',hex:'#1E1E1E'},white:{zh:'白',hex:'#FAFAFA'},gray:{zh:'灰',hex:'#9A9A9A'}
};
const COLOR_FAMS=['red','orange','yellow','green','blue','purple','pink','brown'];
const RIDDLES={
 red:['我是消防車的衣服，也是草莓的外套。','番茄熟透了，就會換上我。','路口號誌最上面那顆燈亮起來時，大家都要停下來。','過年時貼在門口的春聯。','蘋果最喜歡穿的顏色。','瓢蟲背上點點以外的顏色。'],
 orange:['我圓圓的、酸酸的，剝開有好多瓣。','秋天的柿子和南瓜都穿著我。','兔子最愛啃的胡蘿蔔是什麼顏色？','太陽下山時，天空會被我染滿。','籃球場上被拍來拍去的那顆球。','老虎身上條紋旁邊的那個顏色。'],
 yellow:['香蕉剝開以前穿的外衣。','小雞毛茸茸的顏色。','向日葵的花瓣，一直看著太陽。','檸檬酸溜溜，穿的就是我。','每天載小朋友上學的校車。','荷包蛋中間圓圓的那一塊。'],
 green:['我是樹葉和草地的顏色。','青蛙跳跳跳，穿著這個顏色。','路口號誌最下面那顆燈亮起時，就可以過馬路了。','青椒和絲瓜的顏色。','西瓜外面那一層硬硬的皮。','毛毛蟲在葉子上，和我一模一樣。'],
 blue:['我是早晨的天空，也是大海的衣服。','晴天抬頭，看到的就是我。','游泳池裡的水，看起來是這個顏色。','牛仔褲最常見的顏色。','鯨魚在什麼顏色的大海裡游泳？','地球儀上最大片的海洋。'],
 purple:['一串葡萄的顏色。','茄子光滑的外皮。','薰衣草田開滿花時的顏色。','葡萄汁灑在衣服上，會留下我的顏色。','芋頭冰淇淋的顏色。','晚霞快要消失時，天邊會出現一點點我。'],
 pink:['櫻花開滿樹的顏色。','小豬圓圓的鼻子。','夜市裡的棉花糖，常常是這個顏色。','桃子害羞時的臉頰。','草莓牛奶的顏色。','火鶴鳥站著一隻腳，穿著這個顏色。'],
 brown:['巧克力的顏色。','大樹的樹幹穿著我。','小熊毛茸茸的外套。','下雨後，泥土的顏色。','爸爸媽媽早上喝的咖啡。','松鼠藏起來的松果。']
};
// grey forest monsters, in level order
const MONSTERS=[
 {id:'m13',w:['green','red','yellow']},{id:'m16',w:['purple','orange','blue']},{id:'m14',w:['red','blue','yellow']},
 {id:'m04',w:['green','yellow','blue']},{id:'m02',w:['orange','yellow','red']},{id:'m01',w:['yellow','green','blue']},
 {id:'m07',w:['blue','purple','green']},{id:'m08',w:['blue','green','yellow']},{id:'m03',w:['red','green','orange']},
 {id:'m06',w:['yellow','red','green']},{id:'m11',w:['purple','blue','orange']},{id:'m09',w:['green','blue','yellow']},
 {id:'m15',w:['purple','blue','red']},{id:'m12',w:['yellow','green','blue']},{id:'m05',w:['orange','green','yellow']},
 {id:'m10',w:['blue','purple','green']}
];
const SKILLS=[
 {name:'火焰拳',need:['red','blue','yellow'],dmg:24,fx:''},
 {name:'水流盾',need:['blue','blue'],dmg:12,fx:'shield'},
 {name:'閃光彈',need:['green','yellow','red'],dmg:20,fx:'time'}
];
const NAMES={a01:'長耳兔兔',a02:'波浪鳥',a03:'傘傘蟲',a04:'刺刺花',a05:'飄飄',a06:'天使小幽',a07:'星星樹',a08:'啦啦毛球',a09:'圍巾貓',a10:'派對章魚',
a11:'小豆芽',a12:'蝶蝶兔',a13:'獨眼毛蟲',a14:'水母咪',a15:'冰棒人',a16:'雙胞泡泡',a17:'鬍子先生',a18:'長帽菇',a19:'小魷魚',a20:'葉子吊吊',
a21:'風箏鳥',a22:'煙火球',a23:'條紋蟲兄弟',a24:'鹿角糰子',a25:'領結熊',b01:'毛毛',b02:'毛線貓',b03:'彩虹電視',b04:'皇冠兔',b05:'雲朵先生',
b06:'黃跳跳',b07:'蘑菇寶寶',b08:'洋蔥妹',b09:'檯燈精',b10:'點點貓',b11:'小蝙蝠',b12:'歪歪',b13:'冰塊爺爺',b14:'水窪芽',b15:'小丑鼻',
b16:'丸子妹',b17:'獨眼鴞',b18:'吐舌蛙',b19:'趴趴狗',b20:'花瓣兔',b21:'望遠眼',b22:'刺刺星',b23:'扁扁魟',b24:'彩斑怪',b25:'禮帽獨眼'};
const RIDDLE_PICS=[{"id":"r01","f":["purple","blue","orange","yellow","brown","red","pink"],"t":2},{"id":"r02","f":["yellow","pink","green","orange","blue","red"],"t":2},{"id":"r03","f":["purple","blue","pink","yellow"],"t":1},{"id":"r04","f":["orange","green","yellow","brown","blue","purple","red","pink"],"t":2},{"id":"r05","f":["blue","orange","purple","green","pink","yellow","red","brown"],"t":2},{"id":"r06","f":["blue","green","yellow","orange","brown","pink","purple","red"],"t":2},{"id":"r07","f":["pink","yellow","purple","red","blue","brown","green","orange"],"t":2}];
const REGN={"a01":3,"a02":5,"a03":14,"a04":5,"a05":3,"a06":2,"a07":3,"a08":3,"a09":6,"a10":4,"a11":4,"a12":7,"a13":7,"a14":9,"a15":6,"a16":3,"a17":7,"a18":2,"a19":9,"a20":6,"a21":7,"a22":16,"a23":7,"a24":8,"a25":2,"b01":3,"b02":9,"b03":9,"b04":7,"b05":6,"b06":3,"b07":9,"b08":6,"b09":10,"b10":6,"b11":10,"b12":6,"b13":3,"b14":3,"b15":11,"b16":6,"b17":7,"b18":2,"b19":4,"b20":5,"b21":4,"b22":9,"b23":1,"b24":6,"b25":5,"r01":19,"r02":12,"r03":6,"r04":30,"r05":23,"r06":17,"r07":22};
